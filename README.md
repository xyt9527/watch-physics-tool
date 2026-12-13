# 高中物理速算 · 手表 / 移动端学习工具

面向初高中学生的物理公式速查与速算工具：单文件响应式网页；另含 iQOO WATCH GT1（BlueOS 方表）手表应用，可打包为 `.rpk` 侧载安装。纯本地运行，无网络请求、无广告、不收集隐私。

## 在线预览

https://xyt9527.github.io/watch-physics-tool/

## 手表版预览（iQOO WATCH GT1，390×450 方表）

| 首页 · 章节列表 | 章节 · 公式列表 |
| --- | --- |
| ![手表首页](docs/watch-screenshots/01-watch-home.png) | ![手表章节](docs/watch-screenshots/02-watch-modules.png) |
| 公式代入计算 | 常用常量 |
| ![手表计算](docs/watch-screenshots/03-watch-calc.png) | ![手表常量](docs/watch-screenshots/04-watch-constants.png) |

## 作品预览（网页版）

| 首页 · 章节模块 | 公式详情 · 符号与条件 |
| --- | --- |
| ![首页](docs/screenshots/01-home.png) | ![公式详情](docs/screenshots/02-detail.png) |
| 计算 / 换算弹窗 | 常用常量 |
| ![计算弹窗](docs/screenshots/03-calc.png) | ![常用常量](docs/screenshots/04-constants.png) |

## 功能内容

- **17 个章节模块，88 条公式，9 个常用常量**
- 每条公式附带符号说明、单位与适用条件 / 模型注解
- 常用量支持代入计算，结果单位可在弹窗内换算
- 深色主题，针对窄屏 / 手表小屏做紧凑卡片排版

## 覆盖章节

运动学、相互作用、牛顿运动定律、曲线运动、万有引力与航天、功和能、动量、静电场、恒定电流、磁场、电磁感应、交变电流、机械振动、机械波、光、热学、原子物理。

## 技术栈

- 原生 HTML5 / CSS3 / JavaScript（无框架、无构建依赖）
- 快应用 `.ux` 页面原型（BlueOS / iQOO WATCH GT1，方形手表 390×450）
- Git + GitHub 版本管理

## 目录结构

```
├── index.html                        # GitHub Pages 入口（物理速算网页）
├── physics-mechanics-tool/           # 网页版源码与历史备份
├── iqoo-watch-gt1-app/               # BlueOS 手表应用源码（.ux + 公式数据）
├── docs/screenshots/                 # 网页版预览截图
└── docs/watch-screenshots/           # 手表版预览截图（390×450 方表）
```

## 手表端说明

`iqoo-watch-gt1-app/` 为 BlueOS 快应用工程，使用 BlueOS Toolkit 编译打包为 `.rpk`；手表版包含 17 模块、88 条公式、9 条常用常量，详情页内置数字键盘代入计算。

## 说明

个人学习练习作品，公式与计算结果请结合教材核对。
