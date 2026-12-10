---
title: "05-RAG"
date: 2026-12-10
cover: false
---
# 思维导图
```mindmap
---
mindmap-theme: "forest"
mindmap-href: "/posts/项目学习/安心保/30-笔记/思维导图/RAG.html"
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
# 笔记

## LangChain提供了丰富的**文档加载器**（**Document Loaders**）

- **Webpages**: 将网页内容加载为Document，例如WebBaseLoader
- **PDFs**: 将PDF文件加载为Document，例如PyPDF、OpenDataLoader PDF
- **CommonFiles**: 各种常见文件类型加载为Document，例如TextLoader、CSVLoader
- **Social platforms**: 从社交媒体加载文档，例如Twitter、Reddit
- **Messaging services**: 从消息平台加载文档，例如Telegram、WhatsApp、Discord
更多文档加载器参考[LangChain官网](https://docs.langchain.com/oss/python/integrations/document_loaders#all-document-loaders)

## 使用MinerU

### 配置TOKEN(.env)
```Python
# MinerU
MINERU_TOKEN=sk-dvxHfoIjDAlhat0iTobAh
```

修改`app.core.config.py`文件，添加一个RAG有关的配置类，添加`mineru_token`配置项：

```Python
class RAGSettings(EnvSettings):
    """RAG相关配置"""
    mineru_token: str = Field(alias="MINERU_TOKEN")

class Settings(BaseSettings):
    app: AppSettings = Field(default_factory=AppSettings)
    db: DatabaseSettings = Field(default_factory=DatabaseSettings)
    llm: LLMSettings = Field(default_factory=LLMSettings)
    logging: LoggingSettings = Field(default_factory=LoggingSettings)
    rag: RAGSettings = Field(default_factory=RAGSettings)
```

### 使用MinerU
MinerU的API是基于Http协议，理论上我们可以直接基于Http请求调用（麻烦）
这里重点说两种：
- **SDK** : 原生SDK，兼容性最好，可以自由的处理MinerU解析好的markdown、images、json
- **LangChain** : 完美适配LangChain，但解析PDF时只能得到markdown，其它内容无法获取

SDK用法

```Plain
uv add mineru-open-sdk==0.2.5
```
Flash模式：
```Python
from mineru import MinerU

# 创建客户端，Flash 模式，无需Token
client = MinerU()
# 解析文件
result = client.flash_extract("./resources/sample.pdf")

# 获取markdown
print(result.markdown)
# 保存到本地
result.save_markdown("./resources/r2.md")
```
Precision模式：
```Python
from mineru import MinerU
from app.core.config import settings

# 创建客户端，Precision 模式，需要Token
client = MinerU(settings.rag.mineru_token)

# 解析文件
result = client.extract("./resources/sample.pdf",model="pipeline")

# 获取markdown
print(result.markdown)
# 输出到本地
# result.save_markdown("./resources/r3.md", with_images=True)
```
OCR功能
对于扫描件类型的PDF，MinerU处理起来也毫不费力，只需要把OCR参数改为True即可：
```Python
from mineru import MinerU
from app.core.config import settings

# 创建客户端，Precision 模式，需要Token
client = MinerU(settings.rag.mineru_token)
# 解析文件，支持各种自定义参数，例如：ocr、
result = client.extract('./resources/small_ocr.pdf', ocr=True)

# 获取markdown
print(result.markdown)
```
MinerU不仅处理PDF是一把好手，它也能处理Html、ppt、pptx、doc、docx、xls、xlsx、图片等多种格式，理论上有这一种加载器就能满足99%的企业需求了。
更何况还免费，真香！

## 常见的文档切分策略如下

|策略名称|核心原理|✅ 优点|❌ 缺点|适用场景|
|---|---|---|---|---|
|**固定长度切分**|按预设字符数或Token数切分|实现简单，速度快，可预测。|易在句子中间截断，严重破坏语义完整性。或者出现超大块。|日志、代码等结构不敏感文本；或作为性能基线。|
|**递归切分**|按优先级分隔符（如段落`\n\n` > 句子`。`）逐级递归分割，直至满足大小要求。|尊重文档结构，语义完整性好，能动态调整。|对无标准分隔符的文本效果下降。|**通用首选**，适用于报告、文章等大多数规范文档。|
|**语义切分**|用嵌入模型计算相邻句子相似度，在低于阈值时切分，识别主题转折点。|最大限度保持语义连贯性，分块质量高。|计算成本高，依赖嵌入模型精度。|对语义完整性要求极高的场景，如学术论文、法律文件。|
|**结构感知切分**|利用文档元数据（如Markdown/HTML标题）识别逻辑区块进行切分。|天然符合文档组织逻辑，结构清晰准确。|需要格式良好的文档，灵活性受限。|Markdown、网页等有清晰原生结构的文档。|
|**滑动窗口切分**|固定窗口，通过高重叠率（如20%）滑动生成连续分块，保留上下文。|上下文连接紧密，避免信息断裂。|冗余度高，存储和计算开销大。|可以与其它策略结合|
