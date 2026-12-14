---
mindmap: true
icon: lucide:mindmap-tree
mindmap-theme: forest
cover: false
date: 2026-12-13
title: "07-Milvus"
---

````mindmap
---
mindmap-theme: "forest"
mindmap-title: "07-Milvus"
---
> [!note]
> ### 介绍
> Milvus 由 Zilliz 开发，并即将捐赠给 Linux 基金会旗下的 LF AI & Data Foundation，现已成为全球领先的开源向量数据库项目之一。
>
> ### Milvus 提供三种部署模式
>
> - Milvus Lite 是一个 Python 库，可轻松集成到您的应用程序中。作为 Milvus 的轻量级版本，它非常适合在 Jupyter Notebook 中进行快速原型设计，或在资源有限的边缘设备上运行。[了解更多](https://milvus.io/docs/zh/milvus_lite.md)。
> - Milvus Standalone 是一种单服务器部署方案，所有组件打包到单个 Docker 镜像中，便于部署。[了解更多](https://milvus.io/docs/zh/install_standalone-docker.md)。
> - Milvus Distributed 可部署在 Kubernetes 集群上，采用专为数十亿量级甚至更大规模场景设计的云原生架构。该架构确保了关键组件的冗余性。[了解更多](https://milvus.io/docs/zh/install_cluster-milvusoperator.md)。
>
> 此次学习使用的是Milvus Standalone

## 部署模式
### Milvus Lite
### Milvus Standalone
### Milvus Distributed
## 基本概念
### 三个核心概念

> [!note]
> ### Collection、Field、Entity
> Milvus 中比较核心的概念有 3 个。它们与 MySQL 中的概念相似，但并不完全等价：
>
> | Milvus     | MySQL  | 含义                   |
> | ---------- | ------ | -------------------- |
> | Collection | Table  | 一组结构相同的数据集合          |
> | Field      | Column | 描述数据的某个属性，例如标题、文本、向量 |
> | Entity     | Row    | Collection 中的一条完整数据  |

- Collection
- Entity
- Field
## Collection结构由Schema控制
### 常见的属性分类

|适用场景|属性|说明|
|---|---|---|
|通用|`field_name`|字段名称|
|`datatype`|字段的数据类型|
|`description`|字段说明|
|主键|`is_primary`|是否为主键|
|`auto_id`|是否由 Milvus 自动生成主键|
|字符串|`max_length`|字符串字段的最大长度|
|向量|`dim`|向量的维度|
|数组[列表]|`element_type`|数组中元素的数据类型|
|`max_capacity`|数组最多可以保存的元素数量|

### 常见的数据类型

> [!note]
> - `VARCHAR`：也就是字符串，除了通用属性外，还需要设置`max_length`属性
> - `INT32`、`INT64`：数字，通常设定通用属性即可
> - `ARRAY`：数组，元素可以是其它类型，数组除了通用属性，还需要设定下列特有属性
> - `element_type`：数组中元素类型
> - `max_capacity`：数组元素数量

### 代码示例


```Python
    schema = client.create_schema(
        auto_id=False,  # 不自动生成id
        enable_dynamic_field=False,  # 是否允许动态字段
    )
    # 添加字段
    schema.add_field(field_name="id", datatype=DataType.INT64, is_primary=True)
    schema.add_field(field_name="h2", datatype=DataType.VARCHAR, max_length=128)
    schema.add_field(field_name="tags", datatype=DataType.ARRAY,
				    element_type=DataType.VARCHAR,max_capacity=10,
                      max_length=64 )

```
### 向量
- 稠密向量
	- 语义检索
- 稀疏向量
	- 关键字检索
### Index
Index，也就是索引，用来提高数据检索速度。根据字段的数据类型不同，Milvus 中常用的索引可以分为三类：
### 总结
- 可以保存
	- 字符串
	- 数字
	- 数组
	- 向量
- 可以添加索引增加访问效率
- 使用
	> [!note]
	> Milvus的概念与MySQL很相似：
	> - MySQL 使用 Table 存储数据，Milvus 使用 Collection；
	> - MySQL 表有列，也就是字段；Milvus 的Collection有Field；
	> - MySQL 使用SQL定义表结构，Milvus 通过 Schema 定义结构；
	> - MySQL 和 Milvus 都可以通过索引提高检索效率。
	>
	> 所以，我们要使用Milvus，也和使用MySQL的步骤类似：
	> 1. 定义 Collection 的字段结构，也就是 Schema；（MySQL定义表中每一个列的约束）
	> 2. 配置字段索引，也就是 Index；（MySQL的字段索引）
	> 3. 根据 Schema 和 Index 创建 Collection。（MySQL创建表）

## 使用Milvus

### 准备工作
- 安装Milvus依赖
	uv add pymilvus
- 配置环境变量
	修改.env文件，添加下面的配置：
	```py
	milvus
	MILVUS_HOST=192.168.150.101
	MILVUS_PORT=19530
	```
	修改app.core.config.py文件，在RAGSettings中添加下面的配置：
	```py
	class RAGSettings(EnvSettings):
	    """RAG相关配置"""
	    mineru_token: str = Field(alias="MINERU_TOKEN")
	    milvus_host: str = Field(alias="MILVUS_HOST", default="127.0.0.1")
	    milvus_port: int = Field(alias="MILVUS_PORT", default=19530)

	    @computed_field
	    @property
	    def milvus_url(self) -> str:
	        return f"http://{self.milvus_host}:{self.milvus_port}"
	```
- 准备文档
	```py
	from langchain_text_splitters import MarkdownHeaderTextSplitter

	def prepare_docs():
	    # =============1.准备文档================
	    with open('./resources/评估.md', 'r', encoding='utf-8') as f:
	        doc = f.read()

	    # =============2.切分文档================
	    # 切分依据，这里是按照三级标题
	    headers_to_split_on = [
	        ("#", "h1"),
	        ("##", "h2"),
	        ("###", "h3"),
	    ]

	    # 创建切分器
	    markdown_splitter = MarkdownHeaderTextSplitter(
	        headers_to_split_on,
	        strip_headers=False  # 在正文中是否去除标题，False，不去除
	    )

	    # 切分文档, 返回的是 list[Document]
	    docs = markdown_splitter.split_text(doc)

	    return docs

	docs = prepare_docs()
	```
	- 切分好的文档
- 初始化向量模型
	```py
	from langchain_ollama import OllamaEmbeddings

	# 1.初始化向量模型，可以把文档转稠密向量
	embeddings = OllamaEmbeddings(
	    model="qwen3-embedding:0.6b",  # 性价比高的模型
	    dimensions=1024  # 可选：减少维度以节省存储
	)
	```
	- 准备向量模型
### 向量库操作
- Collection操作步骤
	- 初始化Milvus客户端（创建Milvus对象）
		```Python
		from pymilvus import MilvusClient
		from app.core.config import settings

		# 初始化客户端
		client = MilvusClient(uri=settings.rag.milvus_url)

		# Collection名称
		collection_name = "my_collection_1"
		```
	- 创建一个Collection
		```Python
		from pymilvus import Function, FunctionType, DataType

		def create_collection():
		     ## 1.schema
		    schema = client.create_schema(
		        auto_id=False,  # 不自动生成id
		        enable_dynamic_field=False,  # 是否允许动态字段
		    )

		    # 1.1.主键字段
		    schema.add_field(field_name="id", datatype=DataType.INT64, is_primary=True)
		    # 1.2.稠密向量字段
		    schema.add_field(field_name="dense", datatype=DataType.FLOAT_VECTOR, dim=1024)
		    # 1.3.稀疏向量字段
		    schema.add_field(field_name="sparse", datatype=DataType.SPARSE_FLOAT_VECTOR)
		    # 1.4.普通元数据字段，用来做数据过滤
		    schema.add_field(field_name="h2", datatype=DataType.VARCHAR, max_length=128)
		    # 1.5.原始文档内容，需要被向量化
		    schema.add_field(
		        field_name="content",
		        datatype=DataType.VARCHAR,
		        max_length=2048,
		        enable_analyzer=True,  # 允许对该字段分词，转稀疏向量
		        analyzer_params={"type": "chinese"}  # 指定分词方式，这里选择中文分词
		    )
		    # 1.6.添加BM25函数，可以自动把原始文档转BM25向量存储
		    bm25_function = Function(
		        name="text_bm25_emb",  # Function name
		        input_field_names=["content"],  # 包含原始文档数据的字段的名称
		        output_field_names=["sparse"],  # 稀疏向量字段的名称
		        function_type=FunctionType.BM25,  # Set to `BM25`
		    )
		    schema.add_function(bm25_function)

		    # 2.索引
		    index_params = client.prepare_index_params()
		    # 2.1.稠密向量索引
		    index_params.add_index(
		        field_name="dense",  # 字段名
		        index_type="AUTOINDEX",  # 稠密向量索引方式
		        metric_type="COSINE"  # 相似度计算方式，COSINE、IP
		    )
		    # 2.2.稀疏向量索引
		    index_params.add_index(
		        field_name="sparse",  # 字段名
		        index_type="SPARSE_INVERTED_INDEX",  # 稀疏向量，采用倒排索引
		        metric_type="BM25",  # 相似度计算方式，支持 BM25
		    )
		    # 2.3.普通字段索引
		    index_params.add_index(field_name="h2", index_type="AUTOINDEX")

		    # 3.创建collection
		    client.create_collection(
		        collection_name=collection_name,
		        schema=schema,
		        index_params=index_params
		    )

		create_collection()
		```
		- 创建Schema对象，添加field（字段）
		- 创建Index对象，指定字段添加索引
		- 创建Collection，调client.create_collection
			- 传参
				- collection_name：collection名称
				- schema：前面定义的schema信息
				- index_params：前面定义的index信息
	- 说明
		> [!note]
		> **说明：**
		> 这里比较特殊的就是稀疏向量字段，我们不是手动把原始文档内容`content`转为稀疏向量，而是配置了Milvus内置的`bm25_function`，其关键配置是：
		> - `input_field_names`：输入字段，就是原始文档字段，本例中是`content`
		> - `output_field_names`：输出字段，就是保存稀疏向量的字段，本例中是`sparse`
		> 将来，Milvus会在存储阶段和检索阶段自动帮我们生成稀疏向量：
		> - 存储文档时，`bm25_function`会自动根据`content`内容生成稀疏向量，存入`sparse`字段中
		> - 检索文档时，`bm25_function`会自动根据用户问题生成稀疏向量，作为检索条件
		> 但需要特别注意的是，`input_field_names`指定的字段必须配置两个参数：
		> - `enable_analyzer=True`：_允许对该字段分词，转BM25稀疏向量_
		> - `analyzer_params={"type": "chinese"}`： _指定分词方式，这里选择中文分词_
		
- 查看Collection
	```Python
	# 查看Collection
	res = client.list_collections()

	print(res)  # ['my_collection_1']
	```
- 删除Collection
	```Python
	# 删除Collection
	client.drop_collection(collection_name=collection_name)
	```
	```Python
	# 删除Collection
	client.drop_collection(collection_name=collection_name)
	```

### GUI
- Milvus的GUI工具
- 访问http://ip:3000 即可查看到控制台
### Entity操作

> [!note]
> 准备好了Collection，就可以开始写入文档数据了，也就是Entity.
> Entity有三种常见操作：
> - `insert`：新增Entity，Entity格式为`dict`，可以是单个，也可以是`list`
> - `upsert`：新增或更新，原理是先根据id删除旧的，再填入新的，如果id不存在则等同于新增
> - `delete`：删除，可以根据filter条件（非向量字段）删除、根据id删除

- insert
- upsert
- delete
### Search
- 参数速查
	其常用参数及核心作用总结如下：

	|参数名|类型/结构|作用与说明|是否必填|
	|---|---|---|---|
	|`collection_name`|`string`|指定要执行搜索的目标集合名称。|**是**|
	|`data`|`list`|查询向量。可以是**单个向量**或包含**多个向量**的批量请求。|**是【条件值】**|
	|`anns_field`|`string`|指定集合中用于存储向量的字段名称。|**通常必填【条件字段】**|
	|`limit`|`int`|返回与查询向量最相似的结果数量（即 **top-K**）。|**是**|
	|`search_params`|`dict`|配置搜索的详细参数。常用键值对示例：<br><br>`"metric_type"`: 度量类型，如 `"IP"`(内 积)、`"COSINE"`(反余弦)。<br><br>`"offset"`: 与 `limit` 配合实现分页，表示跳过的记录数。<br><br>`"radius"`, `"range_filter"`: 用于范围搜索。|否|
	|`filter`|`string`|在向量搜索前执行的**标量过滤**表达式（如 `"color == 'red'"`），用于缩小搜索范围。|否|
	|output_fields|list[string]|指定搜索结果中需要返回的实体字段（如 ["id", "color", "price"]）。|否|
	|`order_by_fields`|`list[dict]`|允许按标量字段排序（如 `[{"field": "price", "order": "asc"}]`），覆盖默认的相似度排序。|否|
	|`ids`|`list[int]`|通过已存在的主键 ID 替代 `data` 来指定查询向量。**不可与** **`data`** **同时使用**。|否|
	|`timezone`|`string`|为本次搜索临时设置 IANA 时区（如 `"America/Havana"`），用于处理 `TIMESTAMPTZ` 字段。|否|
- 稠密向量检索
	> [!note]
	> - 将用户问题向量化
	> - 使用Milvus的search方法检索
	>     - 参数：
	> 			collection_name :如：collection_name=collection_name
	> 			anns_field：如："dense"
	> 			data：如：data=[问题向量]
	> 			limit：如：limit=3
	> 		search_params：如：search_params={"metric_type":"COSINE"} output_fields：output_fields=["content", "h2"]
	> - 遍历结果
	>     
	>
	> ```Python
	> def search_by_dense(query:str):
	>     # 1、将用户问题向量化
	>     vector = embeddings.embed_query(query)
	>     #2、使用milvus提供的search方法检索
	>     result = client.search(
	>         collection_name="hm_collection",       # 指定从哪个collection检索数据
	>         anns_field="dense",                    # 指定检索的字段（以稠密向量字段为条件字段）
	>         data=[vector],                         # 指定检索的条件值（问题向量）
	>         limit=3,                               # 指定返回的最多个数
	>         search_params={"metric_type": "COSINE"},    # 如果以稠密向量为条件检索，需要指定检索的                                                        度量类型为COSINE
	>         output_fields=["h2", "content"]        # 检索出的对应字段（标题和内容）
	>     )
	>     
	>     #3、解析结果： result: [[A,B,C]]
	>     for item in result:
	>         for doc in item:
	>             print(doc)
	>             print("===========================================")
	>             print("===========================================")
	> ```
	
- 稀疏向量检索
	> [!note]
	> - 使用Milvus的search方法检索
	>     - 参数：
	> 			collection_name :如：collection_name=collection_name
	> 			anns_field：如："sparse"
	> 			data：如：data=[问题]
	> 			limit：如：limit=3 output_fields：output_fields=["content", "h2"]
	> - 遍历结果
	>     
	> ```Python
	> # 定义稀疏检索函数
	> def sparse_search(query: str):
	>     # 1.直接检索，内置的hm25函数会自动把query转向量
	>     res = client.search(
	>         collection_name=collection_name,  # Collection名称
	>         data=[query],
	>         anns_field="sparse",  # 检索字段名（稀疏）
	>         limit=3,  # 查询文档最大数量
	>         output_fields=["content", "h2"]  # 要返回的字段名
	>     )
	>     # 2.打印结果
	>     for hits in res:
	>         for hit in hits:
	>             print(hit)
	> ```
````
