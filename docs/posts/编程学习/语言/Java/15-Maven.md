---
mindmap: true
icon: lucide:mindmap-tree
cover: false
date: 2026-12-28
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
			- scope

### 依赖传递
- 引入第三方依赖的时候, 该第三方相关的依赖也会被一并引入进来 %%w=424%%

### 依赖冲突

### 依赖范围
- compile:  编译、测试、运行
- test: 测试    junit
- provided: 编译, 测试
- runtime: 测试, 运行

### 排除依赖

```Java
<!--导入spring-web的起步依赖-->
&lt;dependency>
    &lt;groupId>org.springframework.boot&lt;/groupId>
    &lt;artifactId>spring-boot-starter-web&lt;/artifactId>
    &lt;version>3.3.5&lt;/version>
    &lt;exclusions>
        &lt;exclusion>
            &lt;artifactId>spring-boot-starter-tomcat&lt;/artifactId>
            &lt;groupId>org.springframework.boot&lt;/groupId>
        &lt;/exclusion>
    &lt;/exclusions>
&lt;/dependency>
```

- 引入依赖, 但是不想要他传递的依赖的话, 可以通过排除依赖进行设置, %%w=457%%

## Maven高级

### Maven 提供了<mark style="background:#ffd43b99">聚合、继承</mark>两大核心高级特性，搭配版本统一管理方案，可实现<mark style="background:#ffd43b99">多模块项目的统一</mark>构建、依赖复用、版本管控，是大型 Maven 项目的标准架构规范。
%%w=372%%

### Maven的聚合
- 核心作用: 解决<mark style="background:#ffd43b99">多模块</mark>项目逐个构建、操作繁琐的问题，通过一个聚合模块，实现<mark style="background:#ffd43b99">所有子模块</mark>一键统一执行编译、测试、打包、安装、部署等全部 Maven 生命周期操作，保证<mark style="background:#ffd43b99">多模块构建一致性</mark>，大幅提升项目构建效率。 %%w=489%%
- Maven 聚合依赖聚合模块（父模块）实现，聚合模块<mark style="background:#ffd43b99">仅用于管理子模块</mark>，<mark style="background:#ffd43b99">无实际业务代码</mark>
- 规范
	``` java
	    <!--    父模块: 为了聚合子模块,必须将packaging 设置为pom-->
	    &lt;packaging>pom&lt;/packaging>


	    <!--    父模块想要指定包含哪些子模块,需要使用modules标签
	            module标签用来指定每个子模块的路径
	    -->
	    &lt;modules>
	        &lt;module>../test1_mvn&lt;/module>
	        &lt;module>../test2_mvn&lt;/module>
	        &lt;module>../test3_mvn&lt;/module>
	    &lt;/modules>

	```
	- 必须将聚合模块(父模块)的打包方式 packaging 设置为 pom，这是聚合模块的强制规范； %%w=591%%
	- 通过 <modules> 标签罗列所有需要统一管理的子模块，配置子模块的相对路径； %%w=528%%
	- 仅需对聚合模块执行 Maven 指令，所有被聚合的子模块会自动按依赖顺序、串行执行对应操作。 %%w=621%%

### Maven的继承
- Maven 继承机制允许子模块<mark style="background:#ffd43b99">继承父聚合模块的依赖配置</mark>，实现<mark style="background:#ffd43b99">依赖复用、版本统一</mark>约束，规避版本混乱、冗余依赖问题。 %%w=404%%
- 两个核心概念
	- 家产（全局继承依赖） %%blue%%
		- <dependencies> 标签中，是所有子模块通用、必备的<mark style="background:#ffd43b99">公共依赖</mark>。 %%w=527%%
		- 核心特性：子模块继承父工程后，无需手动引入，可直接自动继承使用。 %%w=480%%
		- 强制开发规范：仅存放所有子模块都必须使用的依赖（如通用工具类、核心基础依赖），<mark style="background:#ffd43b99">局部模块专用依赖严禁放入</mark>，避免依赖冗余。 %%w=525%%
	- 家规（版本约束管控） %%blue%%
		- <dependencyManagement> 内部的 <dependencies> 中，用于<mark style="background:#ffd43b99">统一</mark>约束依赖<mark style="background:#ffd43b99">版本</mark>。 %%w=545%%
		- 核心特性：<mark style="background:#ffd43b99">不会</mark>被子模块自动继承，<mark style="background:#ffd43b99">仅做版本管控</mark>；<mark style="background:#ffd43b99">子模块</mark>需要使用对应依赖时，<mark style="background:#ffd43b99">只需声明坐标</mark>，无需指定版本，自动遵循父模块定义的版本。 %%w=553%%
- 家产是“全员共享依赖”，家规是“全员版本约束”，二者分工明确，缺一不可。 %%w=517%%
- maven的家规管理优化
	- Maven 标准优化方案：<properties>将所有依赖版本号抽取到  <mark style="background:#ffd43b99">全局属性</mark>中统一管理，实现<mark style="background:#ffd43b99">一处修改、全局生效</mark>。 %%w=383%%
````
