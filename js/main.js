// ===== 主入口文件 =====

import { 
    XIAOHONGSHU_SIZE, 
    DEFAULT_CONFIG, 
    FONT_CONFIG, 
    PAPER_CONFIG, 
    THEME_CONFIG 
} from './config.js';
import { CanvasRenderer } from './canvas-renderer.js';
import { MarkdownParser } from './markdown-parser.js';

class TextToImageApp {
    constructor() {
        this.config = { ...DEFAULT_CONFIG };
        this.renderer = new CanvasRenderer();
        this.parser = new MarkdownParser();
        this.pages = [];
        this.currentPage = 0;
        
        this.init();
    }

    init() {
        this.bindElements();
        this.bindEvents();
        this.loadFromStorage();
        this.updatePreview();
    }

    bindElements() {
        // 编辑器
        this.inputText = document.getElementById('markdown-input');
        this.charCount = document.getElementById('char-count');
        this.pageEstimate = document.getElementById('page-estimate');
        
        // 字体按钮
        this.fontButtons = document.querySelectorAll('.font-btn');
        
        // 纸张按钮
        this.paperButtons = document.querySelectorAll('.paper-btn');
        
        // 主题按钮
        this.themeButtons = document.querySelectorAll('.theme-btn');
        
        // 滑块
        this.fontSizeSlider = document.getElementById('font-size');
        this.fontSizeValue = document.getElementById('font-size-value');
        this.lineHeightSlider = document.getElementById('line-height');
        this.lineHeightValue = document.getElementById('line-height-value');
        
        // 预览区域
        this.previewWrapper = document.getElementById('preview-wrapper');
        this.currentPageEl = document.getElementById('current-page');
        this.totalPagesEl = document.getElementById('total-pages');
        this.prevPageBtn = document.getElementById('prev-page');
        this.nextPageBtn = document.getElementById('next-page');
        
        // 导出按钮
        this.exportPngBtn = document.getElementById('export-png');
        this.exportJpgBtn = document.getElementById('export-jpg');
        
        // 工具栏按钮
        this.toolbarBtns = document.querySelectorAll('.toolbar-btn');
        
        // 模态框
        this.downloadModal = document.getElementById('download-modal');
        this.modalClose = document.querySelector('.modal-close');
        this.downloadBtn = document.getElementById('download-btn');
        this.downloadPreview = document.getElementById('download-preview');
        
        // 加载动画
        this.loadingOverlay = document.getElementById('loading');
    }

    bindEvents() {
        // 输入事件
        this.inputText.addEventListener('input', () => {
            this.updateCharCount();
            this.saveToStorage();
            this.debouncePreview();
        });

        // 字体选择
        this.fontButtons.forEach(btn => {
            btn.addEventListener('click', () => {
                this.setFont(btn.dataset.font);
            });
        });

        // 纸张选择
        this.paperButtons.forEach(btn => {
            btn.addEventListener('click', () => {
                this.setPaper(btn.dataset.paper);
            });
        });

        // 主题选择
        this.themeButtons.forEach(btn => {
            btn.addEventListener('click', () => {
                this.setTheme(btn.dataset.theme);
            });
        });

        // 字号滑块
        this.fontSizeSlider.addEventListener('input', (e) => {
            this.config.fontSize = parseInt(e.target.value);
            this.fontSizeValue.textContent = this.config.fontSize;
            this.debouncePreview();
        });

        // 行距滑块
        this.lineHeightSlider.addEventListener('input', (e) => {
            this.config.lineHeight = parseFloat(e.target.value);
            this.lineHeightValue.textContent = this.config.lineHeight;
            this.debouncePreview();
        });

        // 分页控制
        this.prevPageBtn.addEventListener('click', () => this.goToPage(this.currentPage - 1));
        this.nextPageBtn.addEventListener('click', () => this.goToPage(this.currentPage + 1));

        // 导出
        this.exportPngBtn.addEventListener('click', () => this.exportImage('png'));
        this.exportJpgBtn.addEventListener('click', () => this.exportImage('jpg'));

        // 工具栏
        this.toolbarBtns.forEach(btn => {
            btn.addEventListener('click', () => {
                this.handleToolbarAction(btn.dataset.action);
            });
        });

        // 模态框
        this.modalClose.addEventListener('click', () => this.hideModal());
        this.downloadModal.addEventListener('click', (e) => {
            if (e.target === this.downloadModal) this.hideModal();
        });
    }

    // 防抖更新预览
    debouncePreview() {
        clearTimeout(this.previewTimeout);
        this.previewTimeout = setTimeout(() => this.updatePreview(), 300);
    }

    setFont(font) {
        this.config.fontFamily = font;
        this.fontButtons.forEach(btn => {
            btn.classList.toggle('active', btn.dataset.font === font);
        });
        this.saveToStorage();
        this.updatePreview();
    }

    setPaper(paper) {
        this.config.paper = paper;
        this.paperButtons.forEach(btn => {
            btn.classList.toggle('active', btn.dataset.paper === paper);
        });
        this.saveToStorage();
        this.updatePreview();
    }

    setTheme(theme) {
        this.config.theme = theme;
        document.body.dataset.theme = theme;
        this.themeButtons.forEach(btn => {
            btn.classList.toggle('active', btn.dataset.theme === theme);
        });
        this.saveToStorage();
        this.updatePreview();
    }

    updateCharCount() {
        const text = this.inputText.value;
        this.charCount.textContent = `${text.length} 字`;
        
        // 估算页数
        const estimatedPages = Math.max(1, Math.ceil(text.length / 500));
        this.pageEstimate.textContent = `约 ${estimatedPages} 页`;
    }

    async updatePreview() {
        const text = this.inputText.value;
        if (!text.trim()) {
            this.previewWrapper.innerHTML = '<div class="empty-state">输入内容预览将在这里显示</div>';
            this.updatePagination(0, 0);
            return;
        }

        const elements = this.parser.parse(text);
        this.pages = await this.renderer.render(elements, this.config);
        
        this.currentPage = 0;
        this.showPage(0);
    }

    showPage(index) {
        if (this.pages.length === 0) return;
        
        const canvas = this.pages[index];
        canvas.style.maxWidth = '100%';
        canvas.style.height = 'auto';
        canvas.style.borderRadius = '8px';
        canvas.style.boxShadow = '0 4px 20px rgba(0,0,0,0.1)';
        
        this.previewWrapper.innerHTML = '';
        this.previewWrapper.appendChild(canvas);
        
        this.updatePagination(index, this.pages.length);
    }

    updatePagination(current, total) {
        this.currentPage = current;
        this.currentPageEl.textContent = total > 0 ? current + 1 : 0;
        this.totalPagesEl.textContent = total;
        
        this.prevPageBtn.disabled = current <= 0;
        this.nextPageBtn.disabled = current >= total - 1;
    }

    goToPage(index) {
        if (index < 0 || index >= this.pages.length) return;
        this.showPage(index);
    }

    handleToolbarAction(action) {
        const textarea = this.inputText;
        const start = textarea.selectionStart;
        const end = textarea.selectionEnd;
        const selectedText = textarea.value.substring(start, end);
        let replacement = '';

        switch (action) {
            case 'bold':
                replacement = `**${selectedText || '粗体文字'}**`;
                break;
            case 'italic':
                replacement = `*${selectedText || '斜体文字'}*`;
                break;
            case 'heading':
                replacement = `\n## ${selectedText || '标题'}\n`;
                break;
            case 'list':
                replacement = selectedText 
                    ? selectedText.split('\n').map(line => `- ${line}`).join('\n')
                    : '- 列表项';
                break;
            case 'quote':
                replacement = `> ${selectedText || '引用文字'}`;
                break;
            case 'clear':
                if (confirm('确定要清空所有内容吗？')) {
                    textarea.value = '';
                    this.updateCharCount();
                    this.saveToStorage();
                    this.updatePreview();
                }
                return;
        }

        textarea.setRangeText(replacement, start, end, 'select');
        textarea.focus();
        this.updateCharCount();
        this.saveToStorage();
        this.debouncePreview();
    }

    async exportImage(format) {
        if (this.pages.length === 0) {
            alert('请先输入一些内容');
            return;
        }

        this.showLoading(true);

        try {
            // 如果有多个页面，创建一个新的大画布
            let exportCanvas;
            if (this.pages.length === 1) {
                exportCanvas = this.pages[0];
            } else {
                // 合并所有页面
                const totalHeight = this.pages.reduce((sum, canvas) => sum + canvas.height, 0);
                exportCanvas = document.createElement('canvas');
                exportCanvas.width = this.pages[0].width;
                exportCanvas.height = totalHeight;
                
                const ctx = exportCanvas.getContext('2d');
                let y = 0;
                for (const canvas of this.pages) {
                    ctx.drawImage(canvas, 0, y);
                    y += canvas.height;
                }
            }

            // 生成图片
            const mimeType = format === 'jpg' ? 'image/jpeg' : 'image/png';
            const quality = format === 'jpg' ? 0.9 : 1;
            const dataUrl = exportCanvas.toDataURL(mimeType, quality);

            // 显示预览
            const img = document.createElement('img');
            img.src = dataUrl;
            this.downloadPreview.innerHTML = '';
            this.downloadPreview.appendChild(img);

            // 设置下载
            this.downloadBtn.onclick = () => {
                const link = document.createElement('a');
                link.download = `笔墨手书_${new Date().getTime()}.${format}`;
                link.href = dataUrl;
                link.click();
                this.hideModal();
            };

            this.showModal();
        } catch (error) {
            console.error('Export error:', error);
            alert('导出失败，请重试');
        } finally {
            this.showLoading(false);
        }
    }

    showLoading(show) {
        this.loadingOverlay.classList.toggle('hidden', !show);
    }

    showModal() {
        this.downloadModal.classList.remove('hidden');
    }

    hideModal() {
        this.downloadModal.classList.add('hidden');
    }

    saveToStorage() {
        const data = {
            text: this.inputText.value,
            config: this.config
        };
        localStorage.setItem('text-to-image-data', JSON.stringify(data));
    }

    loadFromStorage() {
        try {
            const saved = localStorage.getItem('text-to-image-data');
            if (saved) {
                const data = JSON.parse(saved);
                if (data.text) {
                    this.inputText.value = data.text;
                    this.updateCharCount();
                }
                if (data.config) {
                    this.config = { ...DEFAULT_CONFIG, ...data.config };
                    this.applyConfig();
                }
            }
        } catch (e) {
            console.error('Load error:', e);
        }
    }

    applyConfig() {
        // 应用字体
        this.fontButtons.forEach(btn => {
            btn.classList.toggle('active', btn.dataset.font === this.config.fontFamily);
        });

        // 应用纸张
        this.paperButtons.forEach(btn => {
            btn.classList.toggle('active', btn.dataset.paper === this.config.paper);
        });

        // 应用主题
        document.body.dataset.theme = this.config.theme;
        this.themeButtons.forEach(btn => {
            btn.classList.toggle('active', btn.dataset.theme === this.config.theme);
        });

        // 应用滑块
        this.fontSizeSlider.value = this.config.fontSize;
        this.fontSizeValue.textContent = this.config.fontSize;
        this.lineHeightSlider.value = this.config.lineHeight;
        this.lineHeightValue.textContent = this.config.lineHeight;
    }
}

// 启动应用
document.addEventListener('DOMContentLoaded', () => {
    new TextToImageApp();
});
