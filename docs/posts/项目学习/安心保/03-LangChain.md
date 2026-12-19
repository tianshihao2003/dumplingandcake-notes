---
mindmap: true
icon: lucide:mindmap-tree
cover: false
date: 2026-12-18
title: "03-LangChain"
---

````mindmap
---
mindmap-title: "03-LangChain"
---
## 认识

> [!note]
> ## LangChain的介绍
>
> LangChain框架的核心就是便捷的开发、调试、评估、部署Agent。
>
> Agent是一种使用大语言模型（LLM）来决定应用程序控制流的系统。
>
> ### 和LLM的区别
>
> |**特性**|**传统聊天机器人/LLM**|**AI Agent**|
> |---|---|---|
> |**交互模式**|被动响应，问一句答一句|主动规划，以目标为导向|
> |**执行力**|停留在文本生成层面|能操作软件、发送邮件、分析数据等...|
> |**自主性**|需要人类给出详细步骤|只需给定最终目标，自主寻找路径|
>
> **总结如下：**
>
> - LLM = 聪明的大脑（只能对话，给出建议）
> - Agent = 聪明的大脑 + 工具（手脚）+ 知识库 + 会话记忆管理 （不仅可以对话，还可以调用工具）

### 架构体系
- LangChain
	- 快速搭建智能应用
- LangGraph
	- 定义智能体的执行流程
- LangSmith
	- 测试、观察、评估、部署智能体

### 入门
- 安装依赖
	- uv add langchain langchain-deepseek
- 在.env配置api_key
- 加载系统环境变量
	- load_dotenv() # 读取.env文件，加入系统环境变量中 %%w=364%%
- 定义工具
	- 定义
		- @tool
		- def get_weather(location: str)
	- 注意：定义工具时，要对工具进行描述
		- """描述"""
		- @tool(函数名,描述)
		- 不写描述会报错
- 定义Agent
	- agent = create_agent()
		- model="模型名"
		- tools = [工具函数1,工具函数2...]
- 调用Agent
	- agent.invoke()
		- {
		- "messages": [{"role": "user", "content": "杭州天气如何？"}]
		- }
- 细节
	- LangChain的Agent无需你指定api_key和base_url，而是会尝试自己去环境变量读取 %%w=545%%
	- Pydantic Settings读取.env只会存入Settings对象，不会反向放入系统环境变量。 %%w=547%%
	- load_dotenv()<br>读取.env文件，加入系统环境变量中

## 模型

### 初始化模型
- init_chat_model函数
	- model：模型名称，必填
	- model_provider：模型提供者
	- api_key
	- base_url
	- 其它模型参数
- 默认认初始化
	- 只是适用于 LangChain默认支持的模型
	- 官方文档模型列表
		https://reference.langchain.org.cn/python/langchain/models/#langchain.chat_models.init_chat_model
- 自定义初始化
	- 在线模型
		- model
		- model_provider
		- base_url
		- api_key
		- import os
			- base_url = os.getenv("")
			- api_key = os.getenv("")
		- init_chat_model()
	- 本地模型
		- model
		- init_chat_model()

### 调用模型
- 直接调用模型
	- response = model.invoke([
	- {"role": "system", "content": "你扮演小团团，用她的身份回答问题"},
	- {"role": "user", "content": "你是谁？"}
	- ])

### 消息
- 消息类型
	- role
		- system
			- 系统提示词
		- user
			- 用户输入
		- assistant
			- LLM生成的响应
- 定义Message消息
	```py
	response = model.invoke([

	SystemMessage(content="你扮演小团团，用她的身份回答问题"),

	HumanMessage(content="你是谁？")

	])
	```
	- SystemMessage
	- HumanMessage

### 输出
- 结构化输出
	- 定义Pydantic BaseModel类(CapitalInfo)
		```py
		class CapitalInfo(BaseModel):
		    name: str = Field(description="首都的名字")
		    location: str = Field(description="首都的地理位置")
		    vibe: str = Field(description="城市气质")
		    economy: str = Field(description="首都的经济来源")
		```
	- 用模型绑定BaseModel 【model.with_structured_output】 %%w=433%%
		- model_with_structured_output = model.with_structured_output(schema=CapitalInfo) %%w=588%%
	- 调用模型
		```py
		response = model_with_structured_output.invoke([
		    HumanMessage("你是科幻小说作家，帮我创造月球首都城市背景。"),
		])
		```
	- print(response)

## Anent

### 调用Agent
- 模式
	- invoke：阻塞式调用
	- stream_events：流式调用
- 步骤
	- 加载环境变量：load_dotenv()
	- 初始化模型
	- 创建智能体
		- create_agent()
	- 工具
	- 调用
		```py
		response = agent.invoke({
			"messages": [HumanMessage("你是谁？")]
		})

		print(response['messages'][-1].content)
		```
- 和调用model的区别
	- 传入参数不同
		- 调用模型：str | list，单个消息或消息的列表
		- 调用Agent：dict，key为messages，value为消息列表 %%w=363%%
	- 返回值不同
		- 调用模型：返回值是AIMessage
		- 调用Agent：返回值是Dict，其中的'messages'是所有历史消息 %%w=418%%
- 流式调用
	- 代码1调用Agnet
		```py
		stream = agent.stream_events(
		    {"messages": [HumanMessage(content="你是谁？")]},
		    version="v3"
		)
		```
		- 参数1：dict，key为messages，value为消息列表 %%w=342%%
		- 参数2：stream的API版本，这里推荐V3 【警告可以忽略】 %%w=392%%
	- 代码2输出结果
		```py
		for message in stream.messages:
		    for text in message.text:
		        print(text, end="",  flush=True)
		```
		- stream.messages是获取消息的事件
		- message.text是AI的消息片段的str文本
- 系统提示词
	```py
	agent = create_agent(
	    model = model,
	    tools=tools,
	    system_prompt="系统提示词"   
	```

## 工具

> [!note]
>
> ## ToolCalling(工具调用)
>
> 介绍：工具的本质就是函数
>
>
> **总结：** 我们只需要这么几件事情：
> - 在调用LLM时传入toos参数，把工具信息发给LLM
> - 在LLM返回结果中找到tool_calls，找到要调用的函数的 函数名 和 参数，然后调用 该函数
> - 把调用函数的结果发给LLM，让LLM生成自然语言回答

### 信息
- 工具名
- 工具的作用描述
- 工具需要的参数
- 获取函数信息的方式
	- 推荐使用第二种方式，即：tool装饰器 + 文档注释 %%w=355%%
		- 基于@tool装饰器属性
			- @tool("平方根", description="计算一个数字的平方根") %%w=388%%
		- 函数的文档注释
			- ![](https://img.tsh520.cn/file/notes/learning/vK3aosrq.webp)
			- 两个保留的参数名
				- config：用来传递运行时配置
				- runtime：用来传递运行时上下
				- 自定义参数不能与之重复！！
		- 基于BaseModel作为schema

## MCP<br>(Model Context Protocol)

### 核心概念
- MCP Server
	- 提供MCP服务的应用，可以是远程服务，也可以是本地服务 %%w=399%%
- MCP Client
	- 连接到MCP服务器，读取MCP信息（特别是Tool信息），供Host使用 %%w=445%%
- MCP Host
	- 协调和管理多个MCP Client的AI应用，比如LangChain的Agent %%w=422%%

### MCP Client 与 MCP Server之间的两种通信协议
%%w=355%%

> [!note]
> ### 通信协议拓展
> MCP说明可以参考Anthropic公司的MCP官方文档：
> https://modelcontextprotocol.io/docs/getting-started/intro
> 有关通信协议可以查看：
> https://modelcontextprotocol.io/specification/2025-11-25/basic/transports

- stdio：本机进程内管道通信（本地 MCP）
	- 优点:  延迟低
	- 缺点:  并发处理能力弱
- streamable_http：走 HTTP 网络请求（远程 MCP） %%w=340%%
	- 优点: 并发处理能力强
	- 缺点: 延迟高

### 连接外部MCP服务

> [!note]
>
> ### 定义mcp client
> [魔塔社区](https://modelscope.cn/mcp/servers/zac2ma/Time-MCP)
> #### 本地
> 例如：Time MCP
> ```py
> mcp client_ client = MultiServerMCPClient( 
> 	{ 
> 		"time-mcp": { 
> 			"transport": "stdio", 
> 			"args": [ "-y", "time-mcp" ], 
> 			"command": "npx" 
> 			} 
> 	} 
> )
> ```
> #### http
> 例如：12306MCP
> ```py
> client_12306 = MultiServerMCPClient(
> 	{ 
> 		"12306": { 
> 			"transport": "streamable_http", 
> 			"url": "https://mcp.api-inference.modelscope.net/21bc03aedd4c42/mcp" 
> 			} 
> 	}
> )
> ```
>
>
> #### 拉取调用
>
> ```py
> # 用client拉取
> tool_ tools = await client_12306.get_tools()
>
> # 创建Agent，绑定模型和工具
>  agent = create_agent(model=model, tools=tools)
>
> # 由于MCP的Tool是异步的，所以必须用ainvoke调用Agent，是异步调用
> response = await agent.ainvoke( 
> 	{
> 		"messages": [HumanMessage("帮我查一下下周四从北京到杭州的高铁")]
> 	}
> )
> ```

- 安装依赖<br>uv add langchain-mcp-adapters
- 本地
	- 下载的方式<br>command
		- npx : 基于node.js的包管理工具
		- uvx : 基于uv(python的uv工具)的包管理工具
	- transport参数
		- 指定MCP服务的通信方式
		- stdio
		- http或者streamable_http
	- 标准mcp配置和LangChain配置的差异
		> [!note]
		> #### 标准MCP配置
		> ```JSON
		> {
		>   "mcpServers": {
		>     "time-mcp": {
		>       "args": [
		>         "-y",
		>         "time-mcp"
		>       ],
		>       "command": "npx"
		>     }
		>   }
		> }
		> ```
		>
		> #### LangChain的MCP配置
		> ```JSON
		> client = MultiServerMCPClient(
		>     {
		>         "time-mcp": {
		>             "transport": "stdio",
		>             "args": [
		>                 "-y",
		>                 "time-mcp"
		>             ],
		>             "command": "npx"
		>         }
		>     }
		> )
		> ```
		
	- 如果是在Notebook运行可能出现事件循环错误，需要加一段判断逻辑<br>见笔记“判断逻辑”
- http
- 拉取调用

### 总结
- MCP是工具开放协议，将定义工具以及调用工具的方式标准化 %%w=412%%
- 连接方式
	- STDIO: 本地MCP服务器
	- HTTP: 远程MCP服务器
- 使用流程
	- 配置MultiServerMCPClient
	- 调用get_tools()获取工具
	- 创建Agent并调用
````
