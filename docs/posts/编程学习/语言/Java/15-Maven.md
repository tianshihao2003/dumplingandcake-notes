---
mindmap: true
icon: lucide:mindmap-tree
cover: false
date: 2026-12-27
title: "15-Maven"
---

````mindmap
---
mindmap-title: "15-Maven"
---
## Maven 是Java 项目构建与管理工具

## 三大作用

### 依赖管理：自动管理第三方 jar 包下载、版本、依赖冲突处理。
%%w=409%%

### 一键构建：一键完成编译、测试、打包、安装、部署，不用手动敲 javac 等命令。
%%w=530%%

### 统一标准化项目目录结构 ：所有 Maven 项目目录结构完全统一，跨平台、多人协作更方便。
%%w=596%%

## 仓库的分类

### 中央仓库：Apache 官方维护，国外服务器，国内访问慢。
%%w=407%%

### 私服（镜像仓库）：国内镜像，例如阿里云私服，镜像中央仓库绝大多数 jar，提升下载速度。
%%w=605%%

### 本地仓库：本机磁盘文件夹，下载的 jar 包保存到此。
%%w=381%%

### 仓库查找顺序：本地仓库 → 私服仓库 / 中央仓库；jar 只下载一次，后续直接读取本地。
%%w=584%%

## 项目结合

```Java
项目根目录
└─ src
    ├─ main               # 正式业务代码
    │   ├─ java           # Java源代码（包、类）
    │   └─ resources      # 配置文件、资源文件
    └─ test               # 单元测试代码
        ├─ java           # 测试Java代码
        └─ resources      # 测试资源配置
pom.xml                   # Maven核心配置文件！！管理依赖、构建信息
```

## 依赖管理

### 引入依赖
- pom.xml
	- <dependencies>
		- <dependency>
			- groupId
			- artifactId
			- version

### 依赖传递

### 依赖冲突

### 依赖范围

### 排除依赖
````
