---
mindmap: true
icon: lucide:mindmap-tree
cover: false
date: 2026-12-17
title: "10-LangGraph"
---

````mindmap
---
mindmap-title: "10-LangGraph"
---
## 作用：在保持Agent的自主控制程度不变的同时，提高Agent的稳定程度
%%w=576%%

## 相关概念

### 状态
- State
	- 整个工作流中流转的数据

### 节点
- node

### 边
- Edge

### 图
- Graph
	- 由Edge和Node组成的工作流

### Checkpointer

> [!note]
> 为了提高应用的运行的稳定程度，LangGraph为节点运行提供了Checkpointer（存档）功能
>
> - **故障恢复**：即便是程序异常中止，也可以随时恢复到失败节点继续执行。
> - **人机交互**：在程序运行中可以暂停工作流，在关键节点允许人工介入，得到人工确认后恢复执行，进一步提高程序的可靠性。
> - **持久记忆**：由于Checkpointer可以持久化存储，能方便的拿到历史信息，因此应用还具备了记忆功能。

## 基本语法

### 背景
- State
	只有继承了TypeDict的类型，才是State

	```Python
	from typing import TypedDict

	class SimpleState(TypedDict):
	    name: str       # 记录用户name
	    greeting: str   # 记录生成的问候语


	 simple = SimpleState(name="zhangsan",greeting="你好")
   
	 {"name":"张三","greeting":"你好"}
 
	 {"name":lisi}
 
	 {"name":lisi,"age":18}
	```
- Node
	> [!note]
	> - **节点（Node）**：工作流中的关键工作代码，主要任务是加工处理State中的数据，用函数来定义
	>     - **输入**：State对象
	>     - **输出**：也是State对象，但是<mark style="background:#d3f8b6">可以用字典</mark>，但是<mark style="background:#d3f8b6">字段必须包含State中定义的属性</mark>
	>     - LangGraph有两个默认的Node是无需定义的，可以直接使用：
	>       **START**：开始节点，也是入口
	>       **END**：结束节点，也是出口
	>     
	>     ```Python
	>     # node 1: 生成问候语的节点
	>     def greet_node(state: SimpleState):
	>         print(f"greet_node is running~")
	>         return {"greeting": f"Hello, {state['name']}!"}
	>         
	>     ```
	
- Edge
	- add_edge()

### 构建图的流程

#### 初始化图的Builder
- new_Builder=StateGraph(State)

#### 使用add_node方法添加节点
- new_builder.add_node("别名",函数名)

#### 使用Edge连接过个节点
- new_builder.add_edge(头,尾)

#### 编译为图
- graph=graph_builder.complie()

#### 执行图
- invoke
	- graph.invoke({"key":"value"})

#### 补充
- 显示工作流图的方法
	```Python
	from IPython.core.display import Image
	# 显示工作流图
	display(Image(graph.get_graph(xray=True).draw_mermaid_png()))
	```

### 创建Graph的一般流程

#### 定义State

#### 定义Node

#### 创建Graph
- 注册State，初始化GraphBuilder
- 注册Node
- 注册Edge
- 编译，得到Graph

#### 执行Graph

### 详解
- State(状态)
	> [!note]
	> **1、State是图的共享内存数据，贯穿整个执行过程**。
	>
	> - State定义Graph中的数据字段（输入的字段、运行的结果）
	> - 每个Node都可以获取State数据、更新的State数据
	>
	> **2、Node返回数据后State的更新处理方式取决于****`Reducers`**
	>
	> - reducer: 本质就是一个函数，用来指定Node对State中字段的处理方式
	> - State中的每个字段都有自己的`Reducer`
	
	- 共享
	- Reducers
		- 默认reducer
			- 覆盖
		- 自定义reducer
			> [!note]
			> 自定义Reducer，需要用到Annotated来定义：
			>
			> - `Annotated[type, reducer]`
			> 	- `type`：字段的类型
			> 	- `reducer`：字段的处理方式
			> 	  
			> 	```py
			> 	class SimpleState(TypedDict): 
			> 		count:int 
			> 		nodes:Annotated[list,add]
			> 	```
			
			- Annotated
			- add拼接追加
- Edge(边)
	LangGraph提供两种Edge：

	|边类型|方法|说明|
	|---|---|---|
	|普通边（Normal Edge）|`add_edge(node_a, node_b)`|固定流向：A执行完一定到B|
	|条件边（Conditional Edge）|`add_conditional_edges(node_a, router)`|router的返回值决定下一节点|
	- 普通边
		- 串行
		- 并行
			注意：如果并行节点同时修改了State的同一个字段，那么这个字段就必须有自定义的Reducer来处理，否则就会出现冲突，会报错！
	- 条件边
		> [!note]
		> 接收两个参数：
		>
		> - `node_a`：是当前节点（这条边开始）
		> - `router`：路由(函数)，逻辑自定义，它的返回值默认就是下个节点的名字。
		
		- 语法add_conditional_edges(node_a, router) %%w=312%%
			- 自定义router
				```py
				def router(state:ScoreState)->Literal["success_node","fail_node"]: 
					score = state["score"] 
					if score >= 60: 
						return "success_node" 
					return "fail_node"
				```
				- 路由函数不是一个工作节点，返回的数据不需要是一个state %%w=409%%
				- 也不需要通过add_node添加节点
				- 路由函数返回的结果<mark style="background:#d3f8b6">一定是下一个要执行的节点名称</mark> %%w=364%%
	- Command实现条件分支
		> [!note]
		> 不想编写Conditional Edge，也可以在Node中直接返回下个节点信息。
		>
		> 但是，由于Node必须返回**对State的更新**，而没有条件边就需要返回**下个节点的名字**。函数返回值只能有一个。所以LangGraph就提供了Command API，用`Command`来指定下个节点以及要更新的字段。
		>
		> 示例：
		> ```Python
		> def node_a(state: State) -> Command[Literal['node_b', 'node_c']]:
		>     # ...
		>     return Command(
		>         update={"k":"v"},
		>         goto="node_b"
		>     )
		> ```
		>
		> 其中：
		>
		> - `update` : 用来指定要更新的State字段
		> - `goto` : 用来指定下个节点

## LangGraph构建Agent

### 基本工作流
- ![](https://img.tsh520.cn/file/notes/learning/4EYqJFHO.webp)

### 消息角色
- state
	- input
	- output
- 自定义消息历史State
	- 为了区分不同角色的消息可以使用他们来定义
		```Python
		from operator import add
		from IPython.core.display import Image
		from typing import TypedDict, Annotated

		from langchain.chat_models import init_chat_model
		from langchain_core.messages import HumanMessage, AIMessage, BaseMessage
		from langgraph.constants import START, END
		from langgraph.graph import StateGraph
		from dotenv import load_dotenv

		load_dotenv()

		# =================0.先初始化一个模型================
		llm = init_chat_model(
		    'deepseek-v4-flash',
		    extra_body = {'thinking': {'type': 'disabled'}}
		)


		class AgentState(TypedDict):
		    input: HumanMessage
		    output: AIMessage

		def llm_node(state: AgentState):
		    print("llm_node is running---")
		    result = llm.invoke([state["input"]])
		    return {"output": result}


		#构建图Builder对象
		builder = StateGraph(AgentState)
		builder.add_node("llm_node",llm_node)

		builder.add_edge(START,"llm_node")
		builder.add_edge("llm_node",END)

		graph = builder.compile()
		display(Image(graph.get_graph(xray=True).draw_mermaid_png()))


		result = graph.invoke({"input":HumanMessage("你好，你是谁?")})
		```
		- HumanMessage
		- AIMessage
	- Agent交互消息类型的公共父类
		- BaseMessage
		- 优化State
			```py
			class AgentState(TypedDict): 
				messages: Annotated[list[BaseMessage],add_messages]
			```
- 默认的MessageState
	记录Agent消息的场景非常常见，所以LangGraph中提供了一个默认的State，专门用来记录消息历史，叫做`MessageState`：

	```Python
	class MessagesState(TypedDict):
	    messages: Annotated[list[AnyMessage], add_messages]
	```
	- 直接传MessageState
		- 定义node
		- 创建Graph

### 会话记忆
- 会话id
	- thread_id
- LangGraph中的Checkpointer来实现
	- InMemorySaver本地内存存储
		```Python
		from langchain_core.messages import HumanMessage, SystemMessage
		from langchain.chat_models import init_chat_model
		from langgraph.constants import START, END
		from langgraph.graph import StateGraph, MessagesState
		from langgraph.checkpoint.memory import InMemorySaver

		# =================0.先初始化一个模型================
		llm = init_chat_model(
		    'deepseek-v4-flash',
		    extra_body = {'thinking': {'type': 'disabled'}}
		)

		# ===============2.定义Node，实现LLM调用===============
		def call_llm(state: MessagesState):
		    # 调用llm，得到结果
		    response = llm.invoke(state['messages'])
		    # 更新state
		    return {"messages": [response]}

		# =================3.创建Graph===============
		builder = StateGraph(MessagesState)
		builder.add_node('llm', call_llm)
		builder.add_edge(START, 'llm')
		builder.add_edge('llm', END)
		graph = builder.compile(checkpointer=InMemorySaver())

		# ================4.调用Graph===================
		config = {"configurable": {"thread_id": "1"}}
		result = graph.invoke(
		    {"messages": [HumanMessage("你好，我是森哥")]},
		    config
		)
		result = graph.invoke(
		    {"messages": [HumanMessage("记得我是谁吗?")]},
		    config
		)
		for message in result['messages']:
		    message.pretty_print()
		```
- 关键步骤
	- 编译图
		- graph = builder.compile(checkpointer=InMemorySaver()) %%w=392%%
	- 调用Graph
		- config = {"configurable": {"thread_id": "1"}}
	- invoke参数传config
- streaming
	```py
	_# ===============Step 4: 调用Graph, stream模式===============_ 
	stream = graph.stream_events( 
		{'messages': [HumanMessage(content='你是谁？')]},
		 version='v3' ) 
	for message in stream.messages: 
		for chunk in message.text: 
			print(chunk, end='', flush=True)
	```
	- LangGraph中的streaming方式与LangChain的Agent一样 %%w=379%%
	- 调用Graph的时候,invoke改为stream_events
	- stream_events参数传v3
	- 双层for循环遍历

### LangChain 和 LangGraph 两者的定位完全不同
%%w=350%%

> [!note]
>   
>
> - **LangGraph**关注的是工作流的编排，你的工作流甚至可以完全与LLM无关，与Agent无关。如果你利用LangGraph开发Agent，可以自由的控制Agent工作流中的每一个细节
>     
>     - 优点：自由度更高。
>     - 缺点：比较繁琐
>     - 场景：需要完全控制Agent工作流程和细节，或者复杂Agent工作流的情况
>         
> - **LangChain**则是提供的统一API，底层基于LangGraph实现Agent，简化了Agent的开发。
>     
>     - 优点：简化Agent开发
>     - 确定：灵活度不如LangGraph
>     - 场景：简单的LLM调用，或者快捷的Agent开发

## Workflow

### LangGraph的能力并不在于构建简单的Agent，而是用图的方式灵活编排任意复杂的工作流。
%%w=319%%

### 常见的六种核心编排模式

左侧的两个：LLM嵌入到了预定义的工作流当中，用于你明确知道工作流程的场景。
右侧的三个：由LLM来控制工作流，更智能化。

- ![](https://img.tsh520.cn/file/notes/learning/MUTyHqdp.webp)

### 路由（Routing)

### 子图嵌套
- LangGraph 支持将 已编译的子图作为父图的一个Node 直接使用 %%w=427%%
- 使用方式
	两种使用方式：

	|方式|API|特点|
	|---|---|---|
	|**直接嵌入**|`add_node("name", compiled_subgraph)`|子图作为图节点，checkpoint与父图集成|
	|**包装调用**|在普通node函数内 `subgraph.invoke()`|需手动传递数据，实现较为麻烦|
	- 直接嵌入
		> [!note]
		> 若采用嵌入模式，且父图的State与子图的State有相同的属性时：
		>
		> - **父→子**: 父图自动将共享key的值传给子图（input projection） 
		> - **子→父**: 子图修改State的key如果父图也有，则按**父图的reducer**写回
		
	- 包装调用

## 个人理解

### 模型调用invoke返回的结果是AIMessage对象
- response.content获取模型回复的内容

### 智能体调用invoke返回的是State字典
- 属性有
	- messages
		- 是一个列表
	- ...
- state['messages'][-1].content获取用户输入

### 每个node返回的必须符合state要求的格式
- 主要是属性字典要记住

### 路由router
- 意图节点
- 获取意图节点返回的值
- 返回之后进入该节点
- 不参与节点的添加

### LangGraph和LangChain的区别
- LangChain底层使用LangGraph实现
````
