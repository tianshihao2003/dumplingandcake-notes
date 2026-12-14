---
mindmap: true
icon: lucide:mindmap-tree
mindmap-theme: forest
cover: false
date: 2026-12-12
title: "08-混合检索-LangChain-Milvus"
---

````mindmap
---
mindmap-theme: "forest"
mindmap-title: "08-混合检索-LangChain-Milvus"
---
## Milvus混合检索

### 背景

> [!note]
> 单一使用稠密检索和稠密检索的时候会出现下面的问题：
> - **稀疏检索**: 可以精确匹配专业名词，但会漏掉同义词或语义接近的内容
> - **稠密检索**: 擅长检索语义接近的内容，但可能错过专业名词，甚至错过关键词
> 
> 所以，最佳的方案就是把两种方案结合，也就是**混合检索**。
> 

### 整体步骤
- 初始化嵌入模型
- 初始化Milvus客户端连接
- 混合检索
	- 创建稠密请求 %%rel=r1%%
	- 创建稀疏请求 %%rel=r1%%
	- 混合在一起
	- 设定融合策略并发送请求 %%rel=r2%%
	- for循环遍历输出结果

### 流程

> [!note]
> 1. **多路召回**：通过稀疏、稠密等多种方式分别查询文档列表，得到多个结果集
>     
> 2. **融合重排**：再将所有文档融合为一个列表，重新打分排序

- 多路召回 %%id=r1%%
- 融合重排
	- 策略方式 %%id=r2%%
		> [!note]
		> 常见的融合重排方式有：
		> - **加权求和:** 首先需要对分数归一化，然后给不同的召回方案设置不同权重，然后合并分数
		> - **RRF**：基于倒数排名求和，只与排名有关，与分数无关
		> - **Cross-Encoder**：利用神经网络模型，对多路结果做精排
		
		- 加权求和
			**加权融合**顾名思义，就是给多路召回的文档分配不同的权重，然后将文档在每一路中的打分加权求和，重新排序。
			- 实现
				先定义一个混合检索函数，但融合重排策略作为参数传递：

				```Python
				#混合检索
				from pymilvus import AnnSearchRequest

				def hybrid_search(query: str, ranker):
				    # 1.创建稠密、稀疏请求
				    # 稠密
				    query_dense_vector = embeddings.embed_query(query)
				    dense_request = AnnSearchRequest(
				        data=[query_dense_vector],
				        anns_field="dense",
				        param={"metric_type": "COSINE"},
				        limit=2,
				    )
				    # 稀疏
				    sparse_request = AnnSearchRequest(
				        data=[query],
				        anns_field="sparse",
				        param={"metric_type": "BM25"},
				        limit=2,
				    )
				    # 混合在一起
				    reqs = [dense_request, sparse_request]

				    # 2.设定融合策略，发送请求
				    res = client.hybrid_search(
				        collection_name=collection_name,
				        reqs=reqs,
				        ranker=ranker,
				        limit=2,
				        output_fields=['content', 'h2']
				    )
				    #[[]]
				    for hits in res:
				        print("TopK results:")
				        for hit in hits:
				            print(hit)
				```



				然后使用Milvus提供好的权重融合策略：

				```Python
				from pymilvus import WeightedRanker

				# 定义加权融合策略
				ranker = WeightedRanker(0.5, 0.5)
				# 测试
				hybrid_search("给教师的建议这本书是谁写的", ranker)
				```
				- 创建多路请求：稀疏、稠密
				- 配置融合策略：加权
				- 发起请求
		- RRF
			**RRF（Reciprocal Rank Fusion，倒数排名融合）** 是一种用于融合多个检索结果列表的算法，它与多路召回的文档得分无关，只关心排名。
		- Cross-Encoder
			> [!note]
			> - **Cross-Encoder**，交叉编码，把用户问题和每个文档一起输入模型，精确打分。
			> - 与之相对的是：**Bi-Encoder**, 并行编码，把用户问题、文档分别交给模型，转为向量，然后比较相似度。
			> - Cross-Encoder需要用专业的**Reranker（重排）模型**
			
			- 配置密钥
			- 定义RerankFunction
				> [!note]
				> Milvus中Cross-Encoder这种策略的Function定义是固定代码，变化的仅仅是模型的提供商、模型的名称。核心代码参数是这样的：
				>
				> - `name`：_ranker名词，自定义，但要唯一_
				> - `input_field_names`：_用来存放原始文档的字段_
				> - `params`：_ranker的核心参数_
				>     - `reranker`：_rerank类型，支持model、rrf、weight等，model就是cross-encoder模式_
				>     - `provider`：_模型的提供商，就是上面说的几个_
				>     - `model_name`：_rerank模型名称_
				>     - `queries`： _查询条件_
				>     - `max_client_batch_size`：_单批次中处理的文档最大数量_

### 过滤

Milvus中的混合检索条件就是一个普通字符串，其语法与MySQL的where条件几乎一样：

```Python
filter = 'id == 1'

filter = 'id >= 1'

filter = 'title like "%重疾险%"'

filter = 'id in [11, 20, 30]'
```

具体语法参考官方文档：https://milvus.io/docs/zh/basic-operators.md

示例代码：

```Python
# RRF 混合检索
from pymilvus import AnnSearchRequest

def hybrid_search(query: str, ranker, filter_query: str = None):
    # 1.创建稠密、稀疏请求
    # 稠密
    query_dense_vector = embeddings.embed_query(query)
    dense_request = AnnSearchRequest(
        data=[query_dense_vector],
        anns_field="dense",
        param={"metric_type": "COSINE"},
        limit=3,
        filter=filter_query
    )
    # 稀疏
    sparse_request = AnnSearchRequest(
        data=[query],
        anns_field="sparse",
        param={"metric_type": "BM25"},
        limit=3,
        filter=filter_query
    )
    # 混合在一起
    reqs = [dense_request, sparse_request]

    # 2.设定融合策略，发送请求
    res = client.hybrid_search(
        collection_name=collection_name,
        reqs=reqs,
        ranker=ranker,
        limit=2,
        output_fields=['content', 'h2']
    )
    for hits in res:
        print("TopK results:")
        for hit in hits:
            print(hit)
   
            
from pymilvus import WeightedRanker

# 定义加权融合策略
ranker = WeightedRanker(0.5, 0.5)
# 测试
hybrid_search("教育的负面作用是什么", ranker, filter_query="h2 == '第一节 教育的功能'")
```

## 使用LangChain对接Milvus

### 整体步骤
- 安装依赖
- 准备文档
	- 准备文档
	- 切分文档
	- 返回切分结果
- 初始化向量模型
- 初始化VectorStore
	注意：代码结构固定，参数值根据实际情况指定即可

	示例代码：

	```Python
	# 三、初始化Collection，或者叫VectorStore
	from langchain_milvus import Milvus, BM25BuiltInFunction
	from app.core.config import settings

	vectorstore = Milvus(
	    embeddings,                             # 稠密向量模型
	    collection_name="langchain_collection", # collection名称
	    builtin_function=BM25BuiltInFunction(   # 生成稀疏向量的函数
	        analyzer_params={"type": "chinese"} # 指定中文分词
	    ),
	    vector_field=["dense", "sparse"],       # 向量字段，包括稠密和稀疏
	    connection_args={
	        "uri": settings.rag.milvus_url,     # milvus的uri路径
	    },
	    drop_old=True,                          # 是否删除旧的collection，避免重复创建
	)
	```
- 操作
	- 添加数据
		新增调用`add_documents()`直接 传入`list[Document]`即可，LangChain会自动根据Document生成Schema、Index、Collection，完全不用我们操心。

		```Python
		# 四、添加数据
		vectorstore.add_documents(docs)
		```
	- 删除数据
		支持基于id的删除：

		```Python
		# 1.删除，传入id集合
		vectorstore.delete([468439912009399490])
		```
- 检索
	> [!note]
	> LangChain-Milvus实现了VectorStore接口，所以用法与之前讲的VectorStore基本一样，并且也支持混合检索。
	>
	> 我们以`similarity_search_with_score`为例，它接收参数：
	> - `query`：查询条件
	> - `k`：查询文档数量
	> - `ranker_type`：重排策略，目前只支持`weighted`、`rrf`两个值
	> - `ranker_params`：重排参数，`ranker_type`不同，传入值也不同
	>     - `weighted`：传入`{"weights": [0.4, 0.6]}`
	>     - `rrf`：传入`{"k": 60}`
	
	- VectorStore接口
	- 参数
	- 混合检索
		- 权重
			```Python
			# 加成绩的检索结果结构为：   [(doc, score),(doc, score)]
			# 不加成绩的检索结果结构为： [doc,doc,doc...]
			results = vectorstore.similarity_search_with_score(
			    query="给教师的建议是谁写的？",
			    k=2,
			    ranker_type="weighted",
			    ranker_params={"weights":[0.6,0.5]}
			)

			#遍历检索到的知识片段
			for doc,score in results:
			    print(f"文档对应的成绩为：{score}")
			    print(doc.page_content)
			    print("===========================")
			```
		- RRF
			```Python
			# [(doc, score),(doc, score)]
			# [doc,doc,doc...]
			results = vectorstore.similarity_search_with_score(
			    query="给教师的建议是谁写的？",
			    k=2,
			    ranker_type="rrf",
			    ranker_params={"k":60}
			)

			#遍历检索到的知识片段
			for doc,score in results:
			    print(f"文档对应的成绩为：{score}")
			    print(doc.page_content)
			    print("===========================")
			```
		- Cross-Encoder
			> [!note]
			> - RRF和加权是LangChain默认支持的重排方案，因此可以用`ranker_type`直接指定。
			> - 但LangChain默认是不支持Cross-Encoder混合检索的，此时不能用`ranker_type`了，而是直接传递一个自定义的`reranker`.
			>
			> 例如，我们要使用DashScope的重排模型，这么做：
			>
			> 1. 先定义生成ranker的函数
			> ```Python
			> from pymilvus import Function, FunctionType
			>
			> def create_cross_encoder_ranker(queries: list[str]):
			>     return Function(
			>         name="dashscope_semantic_ranker",  # ranker名词，唯一即可
			>         input_field_names=["text"],  # 原始文档字段
			>         function_type=FunctionType.RERANK,  # ranker类型，这里是固定值
			>         params={
			>             "reranker": "model",  # rerank类型，基于模型rerank，也就是cross-encoder
			>             "provider": "ali",  # rerank模型提供者
			>             "model_name": "gte-rerank-v2",  # rerank模型名称
			>             "queries": queries,  # 查询条件
			>             "max_client_batch_size": 5,  # 向模型发送请求时的批处理限制
			>         },
			>     )
			> ```
			> 2. 再定义混合检索函数：
			> ```Python
			> query = "给教师的建议这本书是谁写的"
			> result = vectorstore.similarity_search_with_score(
			>         query,
			>         k=3,            # 最终返回的TopK
			>         reranker=create_cross_encoder_ranker([query])
			>     )
			> for doc, score in result:
			>     print(f"============score: {score}==============")
			>     print(doc.model_dump_json(indent=2))
			> ```
			
	- 遍历检索到的知识片段
	- 过滤搜索
		LangChain是支持过滤检索的，表达式与Milvus一样：

		```Python
		query = "教育学"

		# 带得分的相似度检索，返回值是list[tuple[Document, float]]
		result = vectorstore.similarity_search_with_score(
		    query,
		    ranker_type="rrf",
		    ranker_params={"k": 60},
		    expr='h3 like "%代表人物%"'
		)

		for doc, score in result:
		    print(f"============score: {score}==============")
		    print(doc.model_dump_json(indent=2))
		```
````
