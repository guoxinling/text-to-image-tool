// ===== Canvas 渲染引擎 =====

import { 
    XIAOHONGSHU_SIZE, 
    PAGE_MARGIN,
    FONT_CONFIG, 
    PAPER_CONFIG, 
    THEME_CONFIG,
    MARKDOWN_STYLES
} from './config.js';

export class CanvasRenderer {
    constructor() {
        this.dpi = XIAOHONGSHU_SIZE.DPI;
        this.width = XIAOHONGSHU_SIZE.WIDTH * this.dpi;
        this.height = XIAOHONGSHU_SIZE.HEIGHT * this.dpi;
        this.margin = PAGE_MARGIN * this.dpi;
    }

    async render(elements, config) {
        const pages = [];
        let currentPage = this.createPage();
        let currentY = this.margin;

        const theme = THEME_CONFIG[config.theme] || THEME_CONFIG.paper;
        const fontConfig = FONT_CONFIG[config.fontFamily] || FONT_CONFIG.caveat;
        const paperConfig = PAPER_CONFIG[config.paper] || PAPER_CONFIG['classic-white'];

        // 基础字体大小
        const baseFontSize = config.fontSize * this.dpi * fontConfig.sizeAdjust;

        for (const element of elements) {
            const result = await this.renderElement(
                element, 
                currentPage, 
                currentY, 
                config, 
                theme, 
                fontConfig,
                paperConfig,
                baseFontSize
            );

            if (result.newPage) {
                // 完成当前页面
                pages.push(currentPage.canvas);
                
                // 创建新页面
                currentPage = this.createPage();
                currentY = this.margin;
                
                // 重新渲染这个元素到新页面
                const retryResult = await this.renderElement(
                    element, 
                    currentPage, 
                    currentY, 
                    config, 
                    theme, 
                    fontConfig,
                    paperConfig,
                    baseFontSize
                );
                currentY = retryResult.y;
            } else {
                currentY = result.y;
            }
        }

        // 添加最后一个页面
        if (currentY > this.margin || pages.length === 0) {
            pages.push(currentPage.canvas);
        }

        return pages;
    }

    createPage() {
        const canvas = document.createElement('canvas');
        canvas.width = this.width;
        canvas.height = this.height;
        
        const ctx = canvas.getContext('2d');
        
        return { canvas, ctx };
    }

    async renderElement(element, page, startY, config, theme, fontConfig, paperConfig, baseFontSize) {
        const { ctx } = page;
        const contentWidth = this.width - (this.margin * 2);

        // 如果是页面开始，先绘制背景
        if (startY === this.margin) {
            this.drawBackground(ctx, theme, paperConfig);
        }

        switch (element.type) {
            case 'heading':
                return this.renderHeading(ctx, element, startY, contentWidth, theme, fontConfig, baseFontSize);
                
            case 'paragraph':
                return this.renderParagraph(ctx, element, startY, contentWidth, theme, fontConfig, baseFontSize, config);
                
            case 'list':
                return this.renderList(ctx, element, startY, contentWidth, theme, fontConfig, baseFontSize, config);
                
            case 'quote':
                return this.renderQuote(ctx, element, startY, contentWidth, theme, fontConfig, baseFontSize, config);
                
            case 'code':
                return this.renderCode(ctx, element, startY, contentWidth, theme, fontConfig, baseFontSize);
                
            case 'hr':
                return this.renderHorizontalRule(ctx, startY, contentWidth, theme);
                
            default:
                return { y: startY };
        }
    }

    drawBackground(ctx, theme, paperConfig) {
        // 填充背景色
        ctx.fillStyle = paperConfig.background;
        ctx.fillRect(0, 0, this.width, this.height);

        // 绘制纸张纹理
        switch (paperConfig.texture) {
            case 'noise':
                this.drawNoiseTexture(ctx);
                break;
            case 'grid':
                this.drawGridTexture(ctx);
                break;
            case 'lined':
                this.drawLinedTexture(ctx);
                break;
            case 'rough':
                this.drawRoughTexture(ctx);
                break;
            case 'watercolor':
                this.drawWatercolorTexture(ctx);
                break;
            case 'vintage':
                this.drawVintageTexture(ctx);
                break;
        }

        // 绘制装饰线
        ctx.strokeStyle = theme.accentColor + '20'; // 20% 透明度
        ctx.lineWidth = 1;
        
        // 左边装饰线
        ctx.beginPath();
        ctx.moveTo(this.margin - 30, this.margin);
        ctx.lineTo(this.margin - 30, this.height - this.margin);
        ctx.stroke();

        // 装饰点
        ctx.fillStyle = theme.accentColor + '40';
        for (let y = this.margin + 60; y < this.height - this.margin; y += 120) {
            ctx.beginPath();
            ctx.arc(this.margin - 30, y, 3, 0, Math.PI * 2);
            ctx.fill();
        }
    }

    drawNoiseTexture(ctx) {
        ctx.globalAlpha = 0.02;
        ctx.fillStyle = '#000';
        for (let i = 0; i < 3000; i++) {
            const x = Math.random() * this.width;
            const y = Math.random() * this.height;
            ctx.fillRect(x, y, 2, 2);
        }
        ctx.globalAlpha = 1;
    }

    drawGridTexture(ctx) {
        ctx.strokeStyle = '#e0e0e0';
        ctx.lineWidth = 0.5;
        ctx.globalAlpha = 0.3;
        
        const gridSize = 20 * this.dpi;
        
        for (let x = this.margin; x < this.width - this.margin; x += gridSize) {
            ctx.beginPath();
            ctx.moveTo(x, this.margin);
            ctx.lineTo(x, this.height - this.margin);
            ctx.stroke();
        }
        
        for (let y = this.margin; y < this.height - this.margin; y += gridSize) {
            ctx.beginPath();
            ctx.moveTo(this.margin, y);
            ctx.lineTo(this.width - this.margin, y);
            ctx.stroke();
        }
        
        ctx.globalAlpha = 1;
    }

    drawLinedTexture(ctx) {
        ctx.strokeStyle = '#e8e8e8';
        ctx.lineWidth = 0.5;
        ctx.globalAlpha = 0.4;
        
        const lineHeight = 32 * this.dpi;
        
        for (let y = this.margin + lineHeight; y < this.height - this.margin; y += lineHeight) {
            ctx.beginPath();
            ctx.moveTo(this.margin, y);
            ctx.lineTo(this.width - this.margin, y);
            ctx.stroke();
        }
        
        ctx.globalAlpha = 1;
    }

    drawRoughTexture(ctx) {
        ctx.globalAlpha = 0.03;
        ctx.fillStyle = '#8B7355';
        
        for (let i = 0; i < 100; i++) {
            const x = Math.random() * this.width;
            const y = Math.random() * this.height;
            const size = Math.random() * 3 + 1;
            ctx.fillRect(x, y, size, size);
        }
        
        ctx.globalAlpha = 1;
    }

    drawWatercolorTexture(ctx) {
        // 模拟水彩纸纹理
        ctx.globalAlpha = 0.02;
        ctx.fillStyle = '#4A7C59';
        
        for (let i = 0; i < 50; i++) {
            const x = Math.random() * this.width;
            const y = Math.random() * this.height;
            const radius = Math.random() * 30 + 10;
            ctx.beginPath();
            ctx.arc(x, y, radius, 0, Math.PI * 2);
            ctx.fill();
        }
        
        ctx.globalAlpha = 1;
    }

    drawVintageTexture(ctx) {
        // 复古纸张纹理
        ctx.globalAlpha = 0.05;
        ctx.fillStyle = '#8B7355';
        
        // 随机污渍
        for (let i = 0; i < 20; i++) {
            const x = Math.random() * this.width;
            const y = Math.random() * this.height;
            const radius = Math.random() * 50 + 20;
            ctx.beginPath();
            ctx.arc(x, y, radius, 0, Math.PI * 2);
            ctx.fill();
        }
        
        ctx.globalAlpha = 1;
    }

    renderHeading(ctx, element, startY, contentWidth, theme, fontConfig, baseFontSize) {
        const style = MARKDOWN_STYLES.h1;
        const fontSize = baseFontSize * (element.level === 1 ? 2.0 : element.level === 2 ? 1.6 : 1.3);
        
        ctx.font = `bold ${fontSize}px ${fontConfig.family}`;
        ctx.fillStyle = theme.textColor;
        
        const marginTop = baseFontSize * style.marginTop;
        const marginBottom = baseFontSize * style.marginBottom;
        
        let y = startY + marginTop;
        
        // 检查是否需要新页面
        if (y + fontSize + marginBottom > this.height - this.margin) {
            return { y: startY, newPage: true };
        }
        
        // 绘制文字
        const text = element.text;
        const lines = this.wrapText(ctx, text, contentWidth);
        
        for (const line of lines) {
            ctx.fillText(line, this.margin, y);
            y += fontSize * 1.2;
        }
        
        // 绘制下划线
        if (element.level === 1) {
            ctx.strokeStyle = theme.primary;
            ctx.lineWidth = 3;
            ctx.beginPath();
            ctx.moveTo(this.margin, y - fontSize * 0.3);
            ctx.lineTo(this.margin + Math.min(contentWidth, ctx.measureText(text).width), y - fontSize * 0.3);
            ctx.stroke();
        }
        
        y += marginBottom;
        
        return { y };
    }

    renderParagraph(ctx, element, startY, contentWidth, theme, fontConfig, baseFontSize, config) {
        const fontSize = baseFontSize;
        const lineHeight = fontSize * config.lineHeight;
        
        ctx.font = `${fontSize}px ${fontConfig.family}`;
        ctx.fillStyle = theme.textColor;
        
        const marginTop = fontSize * 0.5;
        const marginBottom = fontSize * 0.5;
        
        let y = startY + marginTop;
        
        // 解析并渲染富文本
        const segments = this.parseRichText(element.text);
        
        for (const segment of segments) {
            if (y > this.height - this.margin - lineHeight) {
                return { y: startY, newPage: true };
            }
            
            switch (segment.type) {
                case 'bold':
                    ctx.font = `bold ${fontSize}px ${fontConfig.family}`;
                    break;
                case 'italic':
                    ctx.font = `italic ${fontSize}px ${fontConfig.family}`;
                    break;
                case 'code':
                    ctx.font = `${fontSize * 0.9}px monospace`;
                    ctx.fillStyle = theme.accentColor;
                    break;
                default:
                    ctx.font = `${fontSize}px ${fontConfig.family}`;
                    ctx.fillStyle = theme.textColor;
            }
            
            const lines = this.wrapText(ctx, segment.text, contentWidth);
            for (const line of lines) {
                if (y > this.height - this.margin - lineHeight) {
                    return { y: startY, newPage: true };
                }
                ctx.fillText(line, this.margin, y);
                y += lineHeight;
            }
        }
        
        y += marginBottom;
        
        return { y };
    }

    renderList(ctx, element, startY, contentWidth, theme, fontConfig, baseFontSize, config) {
        const fontSize = baseFontSize;
        const lineHeight = fontSize * config.lineHeight;
        const indent = fontSize * 1.5;
        const bulletWidth = fontSize;
        
        ctx.font = `${fontSize}px ${fontConfig.family}`;
        ctx.fillStyle = theme.textColor;
        
        let y = startY + fontSize * 0.3;
        let index = 1;
        
        for (const item of element.items) {
            if (y > this.height - this.margin - lineHeight) {
                return { y: startY, newPage: true };
            }
            
            // 绘制项目符号
            const bullet = element.ordered ? `${index}.` : '•';
            ctx.font = element.ordered ? `${fontSize}px ${fontConfig.family}` : `${fontSize * 1.2}px ${fontConfig.family}`;
            ctx.fillStyle = theme.accentColor;
            ctx.fillText(bullet, this.margin + indent - bulletWidth, y);
            
            // 绘制文字
            ctx.font = `${fontSize}px ${fontConfig.family}`;
            ctx.fillStyle = theme.textColor;
            
            const itemWidth = contentWidth - indent - bulletWidth - 10;
            const lines = this.wrapText(ctx, item.text, itemWidth);
            
            for (let i = 0; i < lines.length; i++) {
                if (y > this.height - this.margin - lineHeight) {
                    return { y: startY, newPage: true };
                }
                ctx.fillText(lines[i], this.margin + indent + 10, y);
                y += lineHeight;
            }
            
            index++;
        }
        
        y += fontSize * 0.3;
        
        return { y };
    }

    renderQuote(ctx, element, startY, contentWidth, theme, fontConfig, baseFontSize, config) {
        const fontSize = baseFontSize;
        const lineHeight = fontSize * config.lineHeight;
        const quoteIndent = fontSize;
        
        // 检查是否需要新页面
        if (startY + fontSize > this.height - this.margin) {
            return { y: startY, newPage: true };
        }
        
        // 绘制引用背景
        const marginTop = fontSize * 0.8;
        const marginBottom = fontSize * 0.8;
        
        let y = startY + marginTop;
        
        ctx.font = `italic ${fontSize}px ${fontConfig.family}`;
        ctx.fillStyle = theme.textColor;
        
        const lines = this.wrapText(ctx, element.text, contentWidth - quoteIndent - 20);
        const quoteHeight = lines.length * lineHeight + marginTop + marginBottom;
        
        if (startY + quoteHeight > this.height - this.margin) {
            return { y: startY, newPage: true };
        }
        
        // 绘制背景
        ctx.fillStyle = theme.quoteBg;
        ctx.fillRect(
            this.margin,
            startY,
            contentWidth,
            quoteHeight
        );
        
        // 绘制左边框
        ctx.fillStyle = theme.primary;
        ctx.fillRect(
            this.margin,
            startY,
            4,
            quoteHeight
        );
        
        // 绘制文字
        ctx.font = `italic ${fontSize}px ${fontConfig.family}`;
        ctx.fillStyle = theme.textColor;
        
        for (const line of lines) {
            ctx.fillText(line, this.margin + quoteIndent, y);
            y += lineHeight;
        }
        
        y += marginBottom - lineHeight;
        
        return { y };
    }

    renderCode(ctx, element, startY, contentWidth, theme, fontConfig, baseFontSize) {
        const fontSize = baseFontSize * 0.85;
        const lineHeight = fontSize * 1.6;
        
        const lines = element.text.split('\n');
        const padding = fontSize;
        const codeHeight = lines.length * lineHeight + padding * 2;
        
        if (startY + codeHeight > this.height - this.margin) {
            return { y: startY, newPage: true };
        }
        
        // 绘制背景
        ctx.fillStyle = theme.codeBg;
        ctx.fillRect(
            this.margin,
            startY,
            contentWidth,
            codeHeight
        );
        
        // 绘制边框
        ctx.strokeStyle = theme.borderColor || '#e0e0e0';
        ctx.lineWidth = 1;
        ctx.strokeRect(
            this.margin,
            startY,
            contentWidth,
            codeHeight
        );
        
        // 绘制文字
        ctx.font = `${fontSize}px monospace`;
        ctx.fillStyle = theme.accentColor;
        
        let y = startY + padding + fontSize;
        for (const line of lines) {
            ctx.fillText(line, this.margin + padding, y);
            y += lineHeight;
        }
        
        return { y: startY + codeHeight + fontSize * 0.5 };
    }

    renderHorizontalRule(ctx, startY, contentWidth, theme) {
        const marginTop = 20 * this.dpi;
        const marginBottom = 20 * this.dpi;
        
        if (startY + marginTop + marginBottom > this.height - this.margin) {
            return { y: startY, newPage: true };
        }
        
        const y = startY + marginTop;
        
        ctx.strokeStyle = theme.primary + '60';
        ctx.lineWidth = 2;
        ctx.setLineDash([10, 10]);
        
        ctx.beginPath();
        ctx.moveTo(this.margin, y);
        ctx.lineTo(this.width - this.margin, y);
        ctx.stroke();
        
        ctx.setLineDash([]);
        
        return { y: y + marginBottom };
    }

    parseRichText(text) {
        const segments = [];
        let remaining = text;
        
        // 正则匹配富文本标签
        const pattern = /<(b|i|code)>([^<]+)<\/\1>/g;
        let lastIndex = 0;
        let match;
        
        while ((match = pattern.exec(text)) !== null) {
            // 添加普通文本
            if (match.index > lastIndex) {
                segments.push({
                    type: 'normal',
                    text: text.slice(lastIndex, match.index)
                });
            }
            
            // 添加富文本
            segments.push({
                type: match[1],
                text: match[2]
            });
            
            lastIndex = pattern.lastIndex;
        }
        
        // 添加剩余文本
        if (lastIndex < text.length) {
            segments.push({
                type: 'normal',
                text: text.slice(lastIndex)
            });
        }
        
        // 如果没有匹配到任何标签，返回整个文本
        if (segments.length === 0) {
            segments.push({ type: 'normal', text });
        }
        
        return segments;
    }

    wrapText(ctx, text, maxWidth) {
        const words = text.split('');
        const lines = [];
        let currentLine = '';
        
        for (const char of words) {
            const testLine = currentLine + char;
            const metrics = ctx.measureText(testLine);
            
            if (metrics.width > maxWidth && currentLine !== '') {
                lines.push(currentLine);
                currentLine = char;
            } else {
                currentLine = testLine;
            }
        }
        
        if (currentLine) {
            lines.push(currentLine);
        }
        
        return lines.length > 0 ? lines : [text];
    }
}
