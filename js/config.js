// ===== 配置常量 =====

// 小红书标准尺寸 (px)
export const XIAOHONGSHU_SIZE = {
    WIDTH: 1242,
    HEIGHT: 1660,
    DPI: 2  // 高清输出倍数
};

// 页面边距
export const PAGE_MARGIN = 80;

// 默认配置
export const DEFAULT_CONFIG = {
    fontFamily: 'caveat',
    fontSize: 18,
    lineHeight: 1.8,
    theme: 'paper',
    paper: 'classic-white',
    padding: 80
};

// 字体配置
export const FONT_CONFIG = {
    'caveat': {
        name: '优雅手写',
        family: "'Caveat', cursive",
        lineHeight: 1.6,
        sizeAdjust: 1.2
    },
    'indie-flower': {
        name: '活泼手写',
        family: "'Indie Flower', cursive",
        lineHeight: 1.7,
        sizeAdjust: 1.1
    },
    'dancing-script': {
        name: '连笔手写',
        family: "'Dancing Script', cursive",
        lineHeight: 1.5,
        sizeAdjust: 1.3
    },
    'patrick-hand': {
        name: '清晰手写',
        family: "'Patrick Hand', cursive",
        lineHeight: 1.6,
        sizeAdjust: 1.0
    },
    'lxgw-wenkai': {
        name: '霞鹜文楷',
        family: "'LXGW WenKai', serif",
        lineHeight: 1.8,
        sizeAdjust: 1.0
    }
};

// 纸张背景配置
export const PAPER_CONFIG = {
    'classic-white': {
        name: '经典白',
        background: '#FFFEF9',
        texture: 'none'
    },
    'cream': {
        name: '奶油纸',
        background: '#FDF8F3',
        texture: 'noise'
    },
    'kraft': {
        name: '牛皮纸',
        background: '#D4C5B5',
        texture: 'kraft'
    },
    'grid': {
        name: '方格纸',
        background: '#FFFEF9',
        texture: 'grid'
    },
    'lined': {
        name: '横线本',
        background: '#FFFEF9',
        texture: 'lined'
    },
    'rough': {
        name: '毛边纸',
        background: '#F5F1EC',
        texture: 'rough'
    },
    'watercolor': {
        name: '水彩纸',
        background: '#FFFCFA',
        texture: 'watercolor'
    },
    'vintage': {
        name: '复古信纸',
        background: '#F0E6D3',
        texture: 'vintage'
    }
};

// 主题配色配置
export const THEME_CONFIG = {
    'paper': {
        name: '素雅纸张',
        primary: '#E8B4B8',
        background: '#FFFEF9',
        textColor: '#2D2A26',
        accentColor: '#8b7355',
        quoteBg: '#FDF8F3',
        codeBg: '#F5F5F4'
    },
    'avocado': {
        name: '牛油果绿',
        primary: '#A8C69F',
        background: '#f8faf6',
        textColor: '#2d4a3e',
        accentColor: '#6B9B6B',
        quoteBg: '#f0f7ec',
        codeBg: '#f0f5f0'
    },
    'caramel': {
        name: '焦糖拿铁',
        primary: '#C4A77D',
        background: '#fdf9f3',
        textColor: '#4a403a',
        accentColor: '#8B7355',
        quoteBg: '#f8f4ec',
        codeBg: '#f5f3f0'
    },
    'midnight': {
        name: '午夜蓝调',
        primary: '#7A9CC6',
        background: '#f5f7fa',
        textColor: '#2d3748',
        accentColor: '#4A6A96',
        quoteBg: '#f0f4f8',
        codeBg: '#f0f2f5'
    },
    'peach': {
        name: '蜜桃乌龙',
        primary: '#F5B7A6',
        background: '#fffaf8',
        textColor: '#4a4a4a',
        accentColor: '#D4877A',
        quoteBg: '#fff5f3',
        codeBg: '#faf5f5'
    }
};

// Markdown 样式配置
export const MARKDOWN_STYLES = {
    h1: {
        fontSize: 2.0,
        fontWeight: 'bold',
        marginTop: 1.5,
        marginBottom: 0.8,
        color: 'inherit'
    },
    h2: {
        fontSize: 1.6,
        fontWeight: 'bold',
        marginTop: 1.2,
        marginBottom: 0.6,
        color: 'inherit'
    },
    h3: {
        fontSize: 1.3,
        fontWeight: 'bold',
        marginTop: 1.0,
        marginBottom: 0.5,
        color: 'inherit'
    },
    paragraph: {
        fontSize: 1.0,
        marginTop: 0.5,
        marginBottom: 0.5,
        lineHeight: 1.8
    },
    list: {
        fontSize: 1.0,
        marginTop: 0.3,
        marginBottom: 0.3,
        indent: 1.5
    },
    quote: {
        fontSize: 1.0,
        marginTop: 0.8,
        marginBottom: 0.8,
        paddingLeft: 1.0,
        borderLeft: 4,
        fontStyle: 'italic'
    },
    code: {
        fontSize: 0.9,
        fontFamily: 'monospace',
        background: true,
        padding: 0.2
    }
};
