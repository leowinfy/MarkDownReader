#!/usr/bin/env node

/**
 * MarkDownReader 索引生成程序
 * 自动扫描docs目录，生成Markdown文件索引JSON
 *
 * 使用方法：
 *   node generate-index.js
 *
 * 开发者：leowinfy
 * 版本：1.0.0
 */

const fs = require('fs');
const path = require('path');

// 配置
const CONFIG = {
    docsDir: path.join(__dirname, '..', 'docs'),
    outputFile: path.join(__dirname, '..', 'data', 'index.json'),
    version: '1.0.0'
};

/**
 * 从Markdown文件内容中提取标题
 * 优先提取第一个#标题，如果没有则使用文件名
 */
function extractTitle(content, fileName) {
    // 匹配第一个 # 开头的标题
    const titleMatch = content.match(/^#\s+(.+)$/m);
    if (titleMatch) {
        return titleMatch[1].trim();
    }
    // 如果没有找到标题，使用文件名（去掉.md扩展名）
    return fileName.replace(/\.md$/i, '');
}

/**
 * 递归扫描目录，构建文件树结构
 */
function scanDirectory(dirPath, relativePath = '') {
    const items = [];

    try {
        const entries = fs.readdirSync(dirPath, { withFileTypes: true });

        // 分离目录和文件
        const directories = [];
        const files = [];

        for (const entry of entries) {
            const name = entry.name;

            // 跳过隐藏文件和目录
            if (name.startsWith('.')) {
                continue;
            }

            const fullPath = path.join(dirPath, name);
            const entryRelativePath = relativePath ? path.join(relativePath, name) : name;

            if (entry.isDirectory()) {
                directories.push({
                    name,
                    fullPath,
                    relativePath: entryRelativePath
                });
            } else if (entry.isFile() && name.toLowerCase().endsWith('.md')) {
                files.push({
                    name,
                    fullPath,
                    relativePath: entryRelativePath
                });
            }
        }

        // 先添加目录（按名称排序）
        directories.sort((a, b) => a.name.localeCompare(b.name, 'zh-CN'));
        for (const dir of directories) {
            const children = scanDirectory(dir.fullPath, dir.relativePath);
            if (children.length > 0) {
                items.push({
                    type: 'directory',
                    name: dir.name,
                    path: `docs/${dir.relativePath.replace(/\\/g, '/')}`,
                    children: children
                });
            }
        }

        // 再添加文件（按名称排序）
        files.sort((a, b) => a.name.localeCompare(b.name, 'zh-CN'));
        for (const file of files) {
            try {
                const stats = fs.statSync(file.fullPath);
                const content = fs.readFileSync(file.fullPath, 'utf-8');
                const title = extractTitle(content, file.name);

                // 生成面包屑路径
                const breadcrumb = file.relativePath.replace(/\\/g, '/').split('/');

                items.push({
                    type: 'file',
                    name: file.name,
                    title: title,
                    path: `docs/${file.relativePath.replace(/\\/g, '/')}`,
                    size: stats.size,
                    modified: stats.mtime.toISOString(),
                    breadcrumb: breadcrumb
                });
            } catch (error) {
                console.warn(`警告：无法读取文件 ${file.name}: ${error.message}`);
            }
        }

    } catch (error) {
        console.error(`错误：无法扫描目录 ${dirPath}: ${error.message}`);
    }

    return items;
}

/**
 * 生成索引JSON文件
 */
function generateIndex() {
    console.log('MarkDownReader 索引生成程序 v' + CONFIG.version);
    console.log('开发者：leowinfy\n');
    console.log(`扫描目录: ${CONFIG.docsDir}`);

    // 确保输出目录存在
    const outputDir = path.dirname(CONFIG.outputFile);
    if (!fs.existsSync(outputDir)) {
        fs.mkdirSync(outputDir, { recursive: true });
    }

    // 扫描目录
    const structure = scanDirectory(CONFIG.docsDir);

    // 生成索引数据
    const indexData = {
        version: CONFIG.version,
        generated: new Date().toISOString(),
        structure: structure
    };

    // 写入JSON文件
    try {
        fs.writeFileSync(
            CONFIG.outputFile,
            JSON.stringify(indexData, null, 2),
            'utf-8'
        );
        console.log(`\n成功生成索引文件: ${CONFIG.outputFile}`);
        console.log(`文件总数: ${countFiles(structure)}`);
        console.log(`目录总数: ${countDirectories(structure)}`);
        console.log('\n完成！现在可以打开 index.html 查看阅读器。');
    } catch (error) {
        console.error(`错误：无法写入索引文件: ${error.message}`);
        process.exit(1);
    }
}

/**
 * 统计文件数量
 */
function countFiles(items) {
    let count = 0;
    for (const item of items) {
        if (item.type === 'file') {
            count++;
        } else if (item.type === 'directory' && item.children) {
            count += countFiles(item.children);
        }
    }
    return count;
}

/**
 * 统计目录数量
 */
function countDirectories(items) {
    let count = 0;
    for (const item of items) {
        if (item.type === 'directory') {
            count++;
            if (item.children) {
                count += countDirectories(item.children);
            }
        }
    }
    return count;
}

// 运行生成程序
if (require.main === module) {
    generateIndex();
}

module.exports = { generateIndex, scanDirectory };
