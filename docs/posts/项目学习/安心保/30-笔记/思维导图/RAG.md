---
mindmap: true
icon: lucide:mindmap-tree
mindmap-theme: forest
cover: false
date: 2026-12-09
title: "RAG"
---

```mindmap
---
mindmap-theme: "forest"
mindmap-title: "RAG"
---
# RAG

## 工具

### 定义工具
- app.agents 包中新建 tools.py
	- 必要条件
		- @tool
		- 描述信息
		- 工具名
		- 工具逻辑实现
		- 以json格式返回给AI
			- return jsonable_encoder(products)

### 为Agent注册工具
- 修改 app.agents.insurance_advisor.py
- 添加到 create_agent() 的 tools 参数中

## RAG介绍

### Retrieval-Augmented Generation<br>就是检索增强生成的意思

## 创建Agent
%%float x=-761 y=-392%%

### 定义系统提示词

### 创建初始化函数
- 初始化模型
	- model = init_chat_model(...)
		- model
		- model_provider
		- api_key
		- extra_body
- 创建Agent
	- agent = create_agent(...)
		- model
		- tools
		- system_prompt
		- checkpointer
- 返回Agent

## 背景

### LLM的幻觉
- 知识的局限性
- 时间的局限性
- 解决办法
	- 外挂知识库
		- 怎么解决知识库庞大的问题？
			- 知识检索
				- 全文关键字检索（不推荐）
				- 语义分析检索
					- 向量相似度判断语义是否相近

## 向量数据库

### Milvus
- 选择的原因：性能最好，而且开源免费

## 最终蓝图

### 检索
- 利用向量相似度检索知识片段

### 增强
- 用检索到的知识片段增强模型，减少幻觉

### 生成
- 模型基于知识片段生成答案

## RAG的核心流程

### 离线阶段
- 知识加载
- 知识切分
- 切分片段向量化
- 存储向量

### 在线阶段
- 问题向量化
- 知识召回
- 生成回答

## LangChain提供的RAG组件

### 离线阶段
- 知识加载
	- Document Loader组件 %%rel=r1 c1=453,-202 c2=73,-247%%
- 知识切分
	- Text Splitter组件 %%rel=r2 c1=140,445 c2=-719,-21%%
- 切分片段向量化
	- Embeddings接口，兼容各类向量模型
- 存储向量
	- VectorStore接口，兼容各类向量数据库

### 在线阶段
- 问题向量化
	- 同样基于Embeddings模型接口
- 知识召回
	- LangChain提供了VectorStore组件<br>简化知识片段的检索操作
- 生成回答
	- 拼接召回知识片段和用户问题，调用模型即可

### 构建知识库

#### 步骤
- 文档加载
	- 文档加载器<br>Document Loaders %%id=r1%%
		- 分类
			- Webpages
			- PDFs
			- CommonFiles
			- Social platforms
			- Messaging services:
		- BaseLoader和Document
			- 所有加载器都继承了BaseLoader
				- 通用方法
					- load() : 一次性加载所有文档
						- 返回list[Document]
						- Document 是对象
							- page_content: 文档内容
							- metadata: 元数据（如来源、页码等）
		- 加载器执行流程 %%rel=r3 c1=-311,33 c2=-337,-67%%
			- 安装依赖
			- 初始化加载器
				- 配置文档
				- 配置规则
			- 使用load()函数加载文佳
			- 遍历得到每一个Document对象
				- 文档内容
				- 文章元数据
		- PDF处理工具：MinerU
			- 注册
			- 配置Token
			- 使用
				- 方法见笔记 %%pink%%
- 文档切分
	- 考虑的点
		- 检索精准度
		- 语义完整度
	- 常见切分策略
		- 固定长度切分
			- 不推荐
		- 递归切分
			- 通用首选
		- 语义切分
		- 结构感知切分
		- 滑动窗口切分
	- TextSplitter接口 %%id=r2%%
		- 执行流程 %%id=r3%%
			- 安装依赖
			- 不同的切分策略有统一的接口父类
				- TextSplitter
					- 拥有的方法
						- split_text：接收普通文本，返回的是切分好的文本列表 %%w=381%%
						- split_documents：接收的是Document列表，返回的是切分后的Document列表 %%w=537%%
			- 按固定长度切分（不推荐）
				- 创建CharacterTextSplitter类对象<br>--切分器对象
					- 参数
						- separator : 分隔符，以此作为分隔的基本单元 %%w=347%%
						- chunk_size : 每一块的理想大小
						- chunk_overlap : 下一块与上一块重叠的大小，也就是滑动窗口切分 %%w=444%%
				- 调用接口方法
				- 输出
			- 递归字符切分（推荐）
				- 创建RecursiveCharacterTextSplitter类对象
					- 参数
						- ![](https://img.tsh520.cn/file/notes/learning/1dxfrzD3.webp)
				- 调用接口方法
				- 输出
			- 结构感知切分 （推荐）
				- 分类
					- MarkdownHeaderTextSplitter  【切分Markdown文件】 %%w=397%%
					- RecursiveJsonSplitter             【切分json格式的文本】 %%w=392%%
					- HTMLHeaderTextSplitter         【切分html页面】 %%w=363%%
				- 以md为例
					- 准备数据
					- 指定切分依据
					- 创建切分器对象
						- MarkdownHeaderTextSplitter
					- 调用方法切分文档
					- 输出返回值
- 向量化
	- 待整理
- 存入向量库
```
