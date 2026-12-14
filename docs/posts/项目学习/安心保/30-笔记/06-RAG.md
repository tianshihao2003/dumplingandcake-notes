---
mindmap: true
icon: lucide:mindmap-tree
mindmap-theme: forest
cover: false
date: 2026-12-13
title: "06-RAG"
---

````mindmap
---
mindmap-theme: "forest"
mindmap-title: "06-RAG"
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
		> [!note]
		> ## LangChain提供了丰富的**文档加载器**（**Document Loaders**）
		>
		> - **Webpages**: 将网页内容加载为Document，例如WebBaseLoader
		> - **PDFs**: 将PDF文件加载为Document，例如PyPDF、OpenDataLoader PDF
		> - **CommonFiles**: 各种常见文件类型加载为Document，例如TextLoader、CSVLoader
		> - **Social platforms**: 从社交媒体加载文档，例如Twitter、Reddit
		> - **Messaging services**: 从消息平台加载文档，例如Telegram、WhatsApp、Discord
		> 更多文档加载器参考[LangChain官网](https://docs.langchain.com/oss/python/integrations/document_loaders#all-document-loaders)
		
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
				> [!note]
				> ### 配置TOKEN(.env)
				> ```Python
				> # MinerU
				> MINERU_TOKEN=sk-dvxHfoIjDAlhat0iTobAh
				> ```
				>
				> 修改`app.core.config.py`文件，添加一个RAG有关的配置类，添加`mineru_token`配置项：
				>
				> ```Python
				> class RAGSettings(EnvSettings):
				>     """RAG相关配置"""
				>     mineru_token: str = Field(alias="MINERU_TOKEN")
				>
				> class Settings(BaseSettings):
				>     app: AppSettings = Field(default_factory=AppSettings)
				>     db: DatabaseSettings = Field(default_factory=DatabaseSettings)
				>     llm: LLMSettings = Field(default_factory=LLMSettings)
				>     logging: LoggingSettings = Field(default_factory=LoggingSettings)
				>     rag: RAGSettings = Field(default_factory=RAGSettings)
				> ```
				>
				> ### 使用MinerU
				> MinerU的API是基于Http协议，理论上我们可以直接基于Http请求调用（麻烦）
				> 这里重点说两种：
				> - **SDK** : 原生SDK，兼容性最好，可以自由的处理MinerU解析好的markdown、images、json
				> - **LangChain** : 完美适配LangChain，但解析PDF时只能得到markdown，其它内容无法获取
				>
				> SDK用法
				>
				> ```Plain
				> uv add mineru-open-sdk==0.2.5
				> ```
				> Flash模式：
				> ```Python
				> from mineru import MinerU
				>
				> # 创建客户端，Flash 模式，无需Token
				> client = MinerU()
				> # 解析文件
				> result = client.flash_extract("./resources/sample.pdf")
				>
				> # 获取markdown
				> print(result.markdown)
				> # 保存到本地
				> result.save_markdown("./resources/r2.md")
				> ```
				> Precision模式：
				> ```Python
				> from mineru import MinerU
				> from app.core.config import settings
				>
				> # 创建客户端，Precision 模式，需要Token
				> client = MinerU(settings.rag.mineru_token)
				>
				> # 解析文件
				> result = client.extract("./resources/sample.pdf",model="pipeline")
				>
				> # 获取markdown
				> print(result.markdown)
				> # 输出到本地
				> # result.save_markdown("./resources/r3.md", with_images=True)
				> ```
				> OCR功能
				> 对于扫描件类型的PDF，MinerU处理起来也毫不费力，只需要把OCR参数改为True即可：
				> ```Python
				> from mineru import MinerU
				> from app.core.config import settings
				>
				> # 创建客户端，Precision 模式，需要Token
				> client = MinerU(settings.rag.mineru_token)
				> # 解析文件，支持各种自定义参数，例如：ocr、
				> result = client.extract('./resources/small_ocr.pdf', ocr=True)
				>
				> # 获取markdown
				> print(result.markdown)
				> ```
				> MinerU不仅处理PDF是一把好手，它也能处理Html、ppt、pptx、doc、docx、xls、xlsx、图片等多种格式，理论上有这一种加载器就能满足99%的企业需求了。
				> 更何况还免费，真香！
				
				- 方法见笔记 %%pink%%
- 文档切分
	- 考虑的点
		- 检索精准度
		- 语义完整度
	- 常见切分策略
		|策略名称|核心原理|✅ 优点|❌ 缺点|适用场景|
		|---|---|---|---|---|
		|**固定长度切分**|按预设字符数或Token数切分|实现简单，速度快，可预测。|易在句子中间截断，严重破坏语义完整性。或者出现超大块。|日志、代码等结构不敏感文本；或作为性能基线。|
		|**递归切分**|按优先级分隔符（如段落`\n\n` > 句子`。`）逐级递归分割，直至满足大小要求。|尊重文档结构，语义完整性好，能动态调整。|对无标准分隔符的文本效果下降。|**通用首选**，适用于报告、文章等大多数规范文档。|
		|**语义切分**|用嵌入模型计算相邻句子相似度，在低于阈值时切分，识别主题转折点。|最大限度保持语义连贯性，分块质量高。|计算成本高，依赖嵌入模型精度。|对语义完整性要求极高的场景，如学术论文、法律文件。|
		|**结构感知切分**|利用文档元数据（如Markdown/HTML标题）识别逻辑区块进行切分。|天然符合文档组织逻辑，结构清晰准确。|需要格式良好的文档，灵活性受限。|Markdown、网页等有清晰原生结构的文档。|
		|**滑动窗口切分**|固定窗口，通过高重叠率（如20%）滑动生成连续分块，保留上下文。|上下文连接紧密，避免信息断裂。|冗余度高，存储和计算开销大。|可以与其它策略结合|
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
	- 向量化模型
		- 本地
		- 云端
	- 步骤
		- 安装依赖
		- 使用
			以本地为例：
			```Python
			from langchain_ollama import OllamaEmbeddings

			# 创建Embedding模型
			ollama_embeddings = OllamaEmbeddings(
			    model="qwen3-embedding:0.6b",  # 性价比高的模型
			    dimensions=1024  # 可选：减少维度以节省存储
			)

			# 向量化单条文本
			text = "我爱上班"
			vector = ollama_embeddings.embed_query(text)
			```

			```Python

			# 批量向量化
			texts = ["我要躺平", "我爱工作", "拒绝加班"]
			vectors = ollama_embeddings.embed_documents(texts)

			print(f"\n批量向量化: {len(vectors)} 条, 维度: {len(vectors[0])}")
			```
			- 创建模型
			- 向量化文本
				- 单条
				- 多条
				- 衡量相似度
					```Python

					print('==============衡量相似度===============')
					import numpy as np


					def cosine_similarity(vec1, vec2):
					    """余弦相似度函数"""
					    dot = np.dot(vec1, vec2)
					    return dot / (np.linalg.norm(vec1) * np.linalg.norm(vec2))

					# 比较向量相似度
					for i, v in enumerate(vectors):
					    similarity = cosine_similarity(vector, v)
					    print(f"{texts[i]}:", similarity)
					```

					```Python
					Cosine Similarity: 0.40952704102474247
					Cosine Similarity: 0.8738909040875059
					Cosine Similarity: 0.42264466004701556
					```
					- 余弦相似函数
- 向量库
	向量库用于存储和检索向量化后的文档。LangChain支持多种向量库：

	|向量库|特点|适用场景|
	|---|---|---|
	|`InMemoryVectorStore`|内存存储，零配置|测试学习|
	|`Chroma`|轻量级，支持持久化|中小规模|
	|`Milvus`|高性能，支持持久化、支持GPU|大规模检索|

	更多支持的向量库参考LangChain官方文档：https://docs.langchain.com/oss/python/integrations/vectorstores
	- LangChain提供了统一的VectorStore接口，使你可以用统一的方式调用任意向量库 %%w=539%%
	- VectorStore接口
		> [!note]
		> LangChain提供了统一的`VectorStore`接口，使你可以用统一的方式调用任意向量库：
		> - `add_documents`: 添加文档到向量库（不用自己做文本向量化，只要提供好向量模型即可）
		> - `delete`: 根据id删除某个文档
		> - `similarity_search`: 基于相似度检索与用户问题有关的文档
		
		- add_documents
		- delete
		- similarity_search
	- 使用
		- 准备文档
		- 初始化VectorStore
			- InMemoryVectorStore方式
				- 传入向量模型
		- 添加/删除文档
			> [!note]
			> 添加和删除方法：
			>
			> - `add_documents`：_接收_`list[Document]`，可以批量添加文档
			> - `delete`：接收list[str]，也就是id集合，可以根据id批量删除文档
			> 示例代码：
			>
			> ```Python
			> # 保存文档到向量数据库
			> ids = vector_store.add_documents(docs)
			>
			> print(ids)
			> ```
			>
			> 删除文档：
			>
			> ```Python
			> # 删除旧文档
			> vector_store.delete(["id1", "id2"])
			> ```
			
			- add_documents
			- delete
		- 检索文档
			> [!note]
			> VectorStore提供了多个检索文档的方法，例如：
			>
			> - `similarity_search`: 基于相似度的搜索
			> - `similarity_search_with_score`: 基于相似度搜索，并且会返回相似度得分
			> - ...
			
			- similarity_search
				> [!note]
				> `similarity_search`方法实现文档相似度检索，其核心参数为：
				> - `query`: 查询条件（用户的问题）
				> 其它参数(并不是所有向量库都支持):
				> - `k`: 要返回的文档最大数量（默认值：4）
				> - `score_threshold`: 相似度打分的最小阈值，低于这个分值的文档会被丢弃
				
				- 核心参数
					- query
				- 其它参数
					- score_threshold
					- k
			- similarity_search_with_score
	- InMemoryVectorStore向量库操作完整流程 %%w=336%%
		```Python
		from langchain_community.embeddings import DashScopeEmbeddings
		from langchain_core.vectorstores import InMemoryVectorStore
		from langchain_ollama import OllamaEmbeddings
		from langchain_text_splitters import MarkdownHeaderTextSplitter

		# 1、加载文档
		with open("./resources/评估.md","r",encoding="utf-8") as f:
		    doc = f.read()

		#2、文档切分：使用结构感知切分
		#定义切分规则：
		split_rule = [
		    ("#","head1"),
		    ("##","head2"),
		    ("###","head3"),
		]
		#定义切分器
		splitter = MarkdownHeaderTextSplitter(split_rule,strip_headers=False)
		#开始切分
		#切分后的结果是一个列表，列表中存储的是一个个document对象（元数据，内容）
		docs = splitter.split_text(doc)

		#3、文档片段向量化
		#初始化向量模型
		emb_model = OllamaEmbeddings(model="qwen3-embedding:0.6b",dimensions=1024)
		# emb_model = DashScopeEmbeddings(model="qwen3-embedding:0.6b",api_key="xxx")
		#向量化
		# results = emb_model.embed_documents([doc.page_content for doc in docs])


		#4、初始化向量库（1、存储向量  2、基于向量库的能力检索）
		# 向量库，可以自动完成文档片段的向量化操作
		vector_store = InMemoryVectorStore(embedding=emb_model)

		#将切分后的文档片段，交给向量库，完成向量化及向量值的存储
		#向量库中，不仅会存储，文档片段对应的向量值，还会存储该文档片段的原文内容、元数据
		vector_store.add_documents(docs)
		# 删除向量库中某一个文档片段及向量
		vector_store.delete(["722684a4-b2ad-4722-92b7-c96356cbbcc0"])
		#检索到的是跟问题最相近的k个文档片段，结果是一个列表，列表中存储的是一个个document对象（元数据，内容）
		search_docs = vector_store.similarity_search(query="论语中教育的目的是什么？",k=1)

		for i, doc in enumerate(search_docs):
		    print(f"第{i+1}个文档片段")
		    print(doc.page_content)
		    print(doc.metadata)
		    print("-"*20)
		    print("-"*20)
		#检索到的是跟问题最相近的k个文档片段，结果是一个列表，列表中[(document, score),(),().....]
		search_docs = vector_store.similarity_search_with_score(query="论语中教育的目的是什么？",k=1)
		count = 1
		for doc,score in search_docs:
		    print(f"第{count}段的成绩为：{score}")
		    print(doc.page_content)
		    print(doc.metadata)
		    count+=1
		    print("-"*20)
		    print("-"*20)

		```

### RGA
- 两种常见的架构方式
	|架构|介绍|可控性|拓展性|延迟|场景|
	|---|---|---|---|---|---|
	|**2-Step RAG**|每次调用agent前都做知识检索，流程简单、可控|✅ High|❌ Low|⚡ Fast|FAQs, 文档问答机器人|
	|**Agentic RAG**|由LLM来思考何时进行知识检索|❌ Low|✅ High|⏳ Variable|绑定了很多工具的研究助手|
	- Step RAG
	- Agentic RAG
````
