---
tags: [卡点本, Docker, 基础镜像与slim标签]
主题: Docker
技术点: 基础镜像与slim标签
更新: 2026-12-28
cover: false
date: 2026-12-28
title: "基础镜像与slim标签"
---

# 基础镜像与slim标签

> 一句话：`lab-app:1.0` 是自己构建的镜像 tag，`python:3.12-slim` 是基础镜像 tag；slim 是官方裁剪版，体积小、不带编译工具。

## 问答

### 2026-12-02 · Q12 · lab-app:1.0 与 FROM python:3.12-slim 是不是一回事

- **问**：「镜像 tag 为 `lab-app:1.0`，不是 `latest`，现在的 `FROM python:3.12-slim` 对吗」
- **答**：
  - 这是两个不同镜像的 tag：`lab-app:1.0` 是你构建出来的镜像，tag 由 `docker build -t lab-app:1.0 .` 指定，Dockerfile 里不写自己的 tag。
  - `FROM python:3.12-slim` 是基础镜像的 tag，`3.12-slim` 本身就是明确版本，不是 `latest`，正好符合「基础镜像不要用 latest」的习惯。
  - `docker build -t lab-app .` 省略 tag 才会得到 `lab-app:latest`，这才是题目要避免的。
- **相关知识点**：KP-05（镜像与 Dockerfile）

### 2026-12-02 · Q12 · slim 是什么，起什么作用

- **问**：「slim 是什么？slim 基础镜像的作用是什么」
- **答**：
  - `slim` 是官方镜像的**标签变体**，不是 Docker 的功能：`python:3.12` 是完整 Debian 版，`python:3.12-slim` 是裁剪版，`python:3.12-alpine` 更小但用 musl。
  - slim 去掉编译器、构建头文件、文档/man page 等非运行必需内容，保留 Python 解释器、标准库和 pip，体积通常从约 1GB 降到约 150MB。
  - 收益：镜像更小、拉取/部署更快、攻击面更小；代价：需要现场编译 C 扩展时可能缺 gcc/头文件，要用多阶段构建或临时装构建依赖。
  - 判断是否需要：只用标准库或纯 wheel 依赖时 slim 足够；需要编译的包要额外处理。
- **相关知识点**：KP-05（基础镜像与镜像体积）
