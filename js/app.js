/**
 * MarkDownReader 主应用
 * 开发者：leowinfy
 * 版本：v1.0.0
 */

class MarkDownReader {
    constructor() {
        this.state = {
            currentIndex: null,        // 当前加载的索引数据
            currentFile: null,          // 当前显示的文件路径
            expandedDirs: new Set(),    // 展开的目录集合
            catalogOpen: false,         // 目录弹窗状态
            vditorInstance: null,       // Vditor实例
            darkMode: false             // 夜间模式状态
        };
    }

    /**
     * 初始化应用
     */
    async init() {
        try {
            // 初始化主题
            this.initTheme();

            // 加载索引文件
            await this.loadIndex();

            // 初始化Vditor
            this.initVditor();

            // 渲染首页目录列表
            this.renderHomeDirectory();

            // 渲染目录弹窗内容
            this.renderCatalogContent();

            // 绑定事件监听
            this.bindEvents();

            // 检查URL hash（支持直接链接）
            this.checkHash();

            console.log('MarkDownReader 初始化成功');
        } catch (error) {
            console.error('初始化失败:', error);
            this.showError('应用初始化失败，请刷新页面重试');
        }
    }

    /**
     * 加载索引文件
     */
    async loadIndex() {
        try {
            const response = await fetch('data/index.json');
            if (!response.ok) {
                throw new Error('索引文件加载失败');
            }
            this.state.currentIndex = await response.json();
            console.log('索引加载成功:', this.state.currentIndex);
        } catch (error) {
            console.error('加载索引失败:', error);
            throw new Error('无法加载文档索引，请确保已运行索引生成程序');
        }
    }

    /**
     * 初始化主题
     */
    initTheme() {
        // 从localStorage读取主题设置
        const savedTheme = localStorage.getItem('theme');
        if (savedTheme === 'dark') {
            this.state.darkMode = true;
            document.documentElement.setAttribute('data-theme', 'dark');
            this.updateThemeButton();
        }
    }

    /**
     * 切换夜间模式
     */
    toggleTheme() {
        this.state.darkMode = !this.state.darkMode;

        if (this.state.darkMode) {
            document.documentElement.setAttribute('data-theme', 'dark');
            localStorage.setItem('theme', 'dark');
        } else {
            document.documentElement.removeAttribute('data-theme');
            localStorage.setItem('theme', 'light');
        }

        this.updateThemeButton();

        // 如果当前正在显示文件，重新渲染以应用新主题
        if (this.state.currentFile) {
            this.loadFile(this.state.currentFile, '');
        }
    }

    /**
     * 更新主题按钮显示
     */
    updateThemeButton() {
        const btnTheme = document.getElementById('btnTheme');
        if (btnTheme) {
            const icon = btnTheme.querySelector('.icon');
            const text = btnTheme.querySelector('.text');

            if (this.state.darkMode) {
                icon.textContent = '☀️';
                text.textContent = '日间';
                btnTheme.title = '切换日间模式';
            } else {
                icon.textContent = '🌙';
                text.textContent = '夜间';
                btnTheme.title = '切换夜间模式';
            }
        }
    }

    /**
     * 初始化Vditor（纯预览模式，不创建编辑器实例）
     */
    initVditor() {
        // 纯预览模式，不需要创建编辑器实例
        // 直接使用Vditor.preview()方法渲染内容
        console.log('Vditor预览模式已准备就绪');
    }

    /**
     * 渲染首页目录列表
     */
    renderHomeDirectory() {
        const directoryList = document.getElementById('directoryList');
        const items = this.state.currentIndex.structure;
        directoryList.innerHTML = this.generateDirectoryListHTML(items, 'home');
    }

    /**
     * 渲染目录弹窗内容
     */
    renderCatalogContent() {
        const catalogContent = document.getElementById('catalogContent');
        const items = this.state.currentIndex.structure;
        catalogContent.innerHTML = this.generateDirectoryListHTML(items, 'catalog');
    }

    /**
     * 生成目录列表HTML（首页和弹窗共用）
     */
    generateDirectoryListHTML(items, context) {
        if (!items || items.length === 0) {
            return '<div class="loading">暂无文档</div>';
        }

        let html = '<ul class="dir-list">';

        // 先显示目录
        const directories = items.filter(item => item.type === 'directory');
        for (const item of directories) {
            const isExpanded = this.state.expandedDirs.has(item.path);
            html += `
                <li class="dir-item directory">
                    <a href="#" data-path="${item.path}" data-type="directory" data-context="${context}">
                        <span class="dir-icon directory ${isExpanded ? 'open' : ''}"></span>
                        <span class="dir-info">
                            <span class="dir-name">${this.escapeHtml(item.name)}</span>
                        </span>
                    </a>
                    ${isExpanded ? `<div class="subdirectory">${this.generateDirectoryListHTML(item.children || [], context)}</div>` : ''}
                </li>
            `;
        }

        // 再显示文件
        const files = items.filter(item => item.type === 'file');
        for (const item of files) {
            const isActive = this.state.currentFile === item.path;
            html += `
                <li class="dir-item ${isActive ? 'active' : ''}">
                    <a href="#" data-path="${item.path}" data-type="file" data-title="${this.escapeHtml(item.title)}" data-context="${context}">
                        <span class="dir-icon file"></span>
                        <span class="dir-info">
                            <span class="dir-name">${this.escapeHtml(item.name)}</span>
                            <span class="dir-title">${this.escapeHtml(item.title)}</span>
                        </span>
                    </a>
                </li>
            `;
        }

        html += '</ul>';
        return html;
    }

    /**
     * 切换目录展开/折叠
     */
    toggleDirectory(dirPath) {
        if (this.state.expandedDirs.has(dirPath)) {
            this.state.expandedDirs.delete(dirPath);
        } else {
            this.state.expandedDirs.add(dirPath);
        }
        // 重新渲染首页和弹窗
        this.renderHomeDirectory();
        this.renderCatalogContent();
    }

    /**
     * 加载文件
     */
    async loadFile(filePath, title) {
        try {
            // 显示加载状态
            this.showLoading();

            // 加载Markdown内容
            const response = await fetch(filePath);
            if (!response.ok) {
                throw new Error('文件加载失败');
            }
            const content = await response.text();

            // 使用Vditor.preview()纯预览模式渲染，根据主题设置mode
            Vditor.preview(document.getElementById('vditor'), content, {
                mode: this.state.darkMode ? 'dark' : 'light',
                cdn: 'https://unpkg.com/vditor@3.9.9',
                hljs: {
                    enable: true,
                    style: this.state.darkMode ? 'github-dark' : 'github'
                },
                math: {
                    engine: 'KaTeX',
                    inlineDigit: false
                },
                lazyLoadImage: true
            });

            // 更新状态
            this.state.currentFile = filePath;

            // 更新URL hash
            window.location.hash = `#${filePath}`;

            // 重新渲染目录列表（更新高亮）
            this.renderHomeDirectory();
            this.renderCatalogContent();

            // 切换到阅读页面
            this.showReaderPage();

            // 关闭目录弹窗
            this.closeCatalog();

        } catch (error) {
            console.error('加载文件失败:', error);
            this.showError(`无法加载文件: ${filePath}`);
        }
    }

    /**
     * 显示阅读页面
     */
    showReaderPage() {
        document.getElementById('homePage').style.display = 'none';
        document.getElementById('readerPage').style.display = 'block';
        document.getElementById('btnCatalog').style.display = 'flex';
        document.getElementById('btnHome').style.display = 'flex';
    }

    /**
     * 显示首页
     */
    showHomePage() {
        document.getElementById('homePage').style.display = 'block';
        document.getElementById('readerPage').style.display = 'none';
        document.getElementById('btnCatalog').style.display = 'none';
        document.getElementById('btnHome').style.display = 'none';
        this.state.currentFile = null;
        window.location.hash = '';

        // 清除高亮
        this.state.currentFile = null;
        this.renderHomeDirectory();
        this.renderCatalogContent();
    }

    /**
     * 打开目录弹窗
     */
    openCatalog() {
        this.state.catalogOpen = true;
        document.getElementById('catalogPanel').classList.add('active');
        document.getElementById('catalogOverlay').classList.add('active');
    }

    /**
     * 关闭目录弹窗
     */
    closeCatalog() {
        this.state.catalogOpen = false;
        document.getElementById('catalogPanel').classList.remove('active');
        document.getElementById('catalogOverlay').classList.remove('active');
    }

    /**
     * 显示加载状态
     */
    showLoading() {
        // 可以添加加载动画
    }

    /**
     * 显示错误信息
     */
    showError(message) {
        alert(message);
    }

    /**
     * 检查URL hash
     */
    checkHash() {
        const hash = window.location.hash;
        if (hash && hash.length > 1) {
            const filePath = hash.substring(1);
            this.loadFile(filePath, filePath);
        }
    }

    /**
     * 绑定事件监听
     */
    bindEvents() {
        // 首页目录列表点击事件
        document.getElementById('directoryList').addEventListener('click', (e) => {
            this.handleDirectoryClick(e);
        });

        // 目录弹窗内容点击事件
        document.getElementById('catalogContent').addEventListener('click', (e) => {
            this.handleDirectoryClick(e);
        });

        // 夜间模式按钮点击事件
        document.getElementById('btnTheme').addEventListener('click', () => {
            this.toggleTheme();
        });

        // 目录按钮点击事件
        document.getElementById('btnCatalog').addEventListener('click', () => {
            this.openCatalog();
        });

        // 首页按钮点击事件
        document.getElementById('btnHome').addEventListener('click', () => {
            this.showHomePage();
        });

        // 关闭目录弹窗按钮
        document.getElementById('btnCloseCatalog').addEventListener('click', () => {
            this.closeCatalog();
        });

        // 点击遮罩层关闭目录弹窗
        document.getElementById('catalogOverlay').addEventListener('click', () => {
            this.closeCatalog();
        });

        // 监听hash变化（支持浏览器前进后退）
        window.addEventListener('hashchange', () => {
            this.checkHash();
        });
    }

    /**
     * 处理目录列表点击事件
     */
    handleDirectoryClick(e) {
        e.preventDefault();
        const link = e.target.closest('a');
        if (!link) return;

        const path = link.dataset.path;
        const type = link.dataset.type;

        if (type === 'file') {
            const title = link.dataset.title || link.dataset.path;
            this.loadFile(path, title);
        } else if (type === 'directory') {
            this.toggleDirectory(path);
        }
    }

    /**
     * HTML转义
     */
    escapeHtml(text) {
        const div = document.createElement('div');
        div.textContent = text;
        return div.innerHTML;
    }
}

// 页面加载完成后初始化应用
document.addEventListener('DOMContentLoaded', () => {
    const app = new MarkDownReader();
    app.init();
});
