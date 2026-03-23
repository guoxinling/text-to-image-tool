// ===== Markdown 解析器 =====

export class MarkdownParser {
    constructor() {
        // 配置 marked
        if (typeof marked !== 'undefined') {
            marked.setOptions({
                breaks: true,
                gfm: true,
                headerIds: false,
                mangle: false
            });
        }
    }

    parse(text) {
        if (!text || !text.trim()) return [];
        
        // 使用 marked 解析 tokens
        const tokens = marked.lexer(text);
        return this.transformTokens(tokens);
    }

    transformTokens(tokens) {
        const elements = [];
        
        for (const token of tokens) {
            const element = this.parseToken(token);
            if (element) {
                elements.push(element);
            }
        }
        
        return elements;
    }

    parseToken(token) {
        switch (token.type) {
            case 'heading':
                return {
                    type: 'heading',
                    level: token.depth,
                    text: this.cleanText(token.text)
                };
                
            case 'paragraph':
                return {
                    type: 'paragraph',
                    text: this.cleanText(token.text)
                };
                
            case 'list':
                return {
                    type: 'list',
                    ordered: token.ordered,
                    items: token.items.map(item => ({
                        type: 'listItem',
                        text: this.cleanText(item.text),
                        task: item.task,
                        checked: item.checked
                    }))
                };
                
            case 'blockquote':
                return {
                    type: 'quote',
                    text: this.cleanText(token.text)
                };
                
            case 'code':
                return {
                    type: 'code',
                    text: token.text,
                    lang: token.lang || ''
                };
                
            case 'hr':
                return {
                    type: 'hr'
                };
                
            case 'space':
                return null; // 忽略空行
                
            default:
                // 尝试处理其他类型的 token
                if (token.text) {
                    return {
                        type: 'paragraph',
                        text: this.cleanText(token.text)
                    };
                }
                return null;
        }
    }

    cleanText(text) {
        if (!text) return '';
        
        // 解析内联 Markdown
        let cleanText = text
            // 粗体 **text**
            .replace(/\*\*(.+?)\*\*/g, '<b>$1</b>')
            // 斜体 *text*
            .replace(/\*(.+?)\*/g, '<i>$1</i>')
            // 删除线 ~~text~~
            .replace(/~~(.+?)~~/g, '<del>$1</del>')
            // 行内代码 `code`
            .replace(/`(.+?)`/g, '<code>$1</code>')
            // 链接 [text](url)
            .replace(/\[(.+?)\]\((.+?)\)/g, '$1')
            // 图片 ![alt](url)
            .replace(/!\[(.+?)\]\((.+?)\)/g, '[图片: $1]');
        
        // 移除 HTML 标签但保留我们添加的
        cleanText = cleanText.replace(/<(?!(?:b|i|del|code)\b)[^>]+>/g, '');
        
        return cleanText;
    }

    // 简单的纯文本解析（备选方案）
    parseSimple(text) {
        const lines = text.split('\n');
        const elements = [];
        let currentParagraph = [];

        for (const line of lines) {
            const trimmed = line.trim();
            
            // 空行，结束当前段落
            if (!trimmed) {
                if (currentParagraph.length > 0) {
                    elements.push({
                        type: 'paragraph',
                        text: currentParagraph.join(' ')
                    });
                    currentParagraph = [];
                }
                continue;
            }

            // 标题
            if (trimmed.startsWith('#')) {
                if (currentParagraph.length > 0) {
                    elements.push({
                        type: 'paragraph',
                        text: currentParagraph.join(' ')
                    });
                    currentParagraph = [];
                }
                
                const level = trimmed.match(/^#+/)[0].length;
                elements.push({
                    type: 'heading',
                    level: Math.min(level, 3),
                    text: trimmed.replace(/^#+\s*/, '')
                });
                continue;
            }

            // 引用
            if (trimmed.startsWith('>')) {
                if (currentParagraph.length > 0) {
                    elements.push({
                        type: 'paragraph',
                        text: currentParagraph.join(' ')
                    });
                    currentParagraph = [];
                }
                
                elements.push({
                    type: 'quote',
                    text: trimmed.replace(/^>\s*/, '')
                });
                continue;
            }

            // 列表
            if (trimmed.match(/^[-*+]\s/)) {
                if (currentParagraph.length > 0) {
                    elements.push({
                        type: 'paragraph',
                        text: currentParagraph.join(' ')
                    });
                    currentParagraph = [];
                }
                
                // 检查是否有连续的列表项
                const listItems = [];
                listItems.push(trimmed.replace(/^[-*+]\s/, ''));
                
                elements.push({
                    type: 'list',
                    ordered: false,
                    items: listItems.map(text => ({ type: 'listItem', text }))
                });
                continue;
            }

            // 普通段落
            currentParagraph.push(trimmed);
        }

        // 处理剩余的段落
        if (currentParagraph.length > 0) {
            elements.push({
                type: 'paragraph',
                text: currentParagraph.join(' ')
            });
        }

        return elements;
    }
}
