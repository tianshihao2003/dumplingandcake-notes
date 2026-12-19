---
mindmap: true
icon: lucide:mindmap-tree
cover: false
date: 2026-12-18
title: "11-LangGraph优化项目的细节"
---

````mindmap
---
mindmap-title: "11-LangGraph优化项目的细节"
---
## 主Graph

### State
- app.agents.schemas.py
	```Python

	from typing import Literal,NotRequired
	from langgraph.graph import MessagesState


	# 路由意图常量
	Intent = Literal[
	    "chitchat",
	    "recommendation_plan",
	    "claim",
	    "human_handoff",
	    "fallback",
	]


	class InsuranceAgentState(MessagesState):
	    """保险顾问主Graph状态"""
	    #messages
	    previous_workflow: NotRequired[Intent]
	    active_workflow: NotRequired[Intent]


	```

### Graph
- app.agents.orchestrator.py

### 生命周期管理
- main
	- lifespan
		- 初始化Graph(Agent)

## 意图识别

### 上下文获取

### 获取上一个节点名

### 获取上一轮的消息

### 结构化输出
- 获取指定属性值（意图）

### 返回意图

## 路由节点

```Python
# 一、定义节点

# 1.路由节点
#6.意图识别节点(让模型分析用户最新的消息，分析用户的意图)
def intent_node(state: InsuranceAgentState) -> Command[Intent]:
    #1.上一轮执行的节点名： active_workflow
    previous_workflow = state.get("active_workflow","")
    #2.获取上一轮执行节点的 执行结果
    previous_ai_msg = find_previous_ai_message(state.get("messages",[]))
    #  拼接上一轮节点名及节点执行结果
    context = f"上一轮执行的节点名:{previous_workflow},上一轮节点执行结果:{previous_ai_msg}"

    #3.调用意图识别方法完成意图识别（传入用户最新消息及上下文信息）
    intent = intent_router.route(state["messages"][-1].content,context)

    #4.更新state 及 跳转到意图识别结果对应的节点
    return Command(
        update={"active_workflow": intent,"previous_workflow": previous_workflow},
        goto=intent
    )

```

### 获取上一轮节点名

### 获取上一轮节点的执行结果

### 拼接节点名及执行结果

### 调用意图是被方法（传入用户最新消息及上下文信息）
%%w=350%%

### 更新state及跳转到意图识别结果指定的节点

## 父Graph接入Agent

### 定义

子Agent不再接收主Checkpointer实例，而是声明`checkpointer=True`，使用父Graph提供的Checkpointer保存自己的状态：

```Python
from langchain.agents import create_agent
from langchain.chat_models import init_chat_model

from app.agents.tools import query_candidate_products, query_product_clause
from app.core.config import settings
from app.core.logging import get_logger
logger = get_logger(__name__)


SYSTEM_PROMPT = """
你是“安心保”的智能保险顾问。
- 你需要使用专业、准确、容易理解的语言回答用户的保险问题。
- 当信息不足时，应先向用户追问，形成用户画像。
- 给用户推荐保险方案时，必须先查询候选产品，根据用户画像，推荐合适的保险组合。
- 回答保险产品的条款问题时，必须先调用query_product_clause查询对应产品的保险条款，再根据检索结果回答。
- 回答用户的问题时，可以将检索到的知识片段所属的来源告知用户（从哪个条款中查询的，从条款中的哪些章节查询的）
- 你的回答必须是基于检索到的保险条款，不要编造保险条款中没有的信息。如果没有相关条款，如实告知用户。
- 回答要简短、精确，不要长篇大论。
"""

def init_insurance_agent():
    logger.info("保险顾问agent-start 初始化保险顾问Agent")
    """初始化保险顾问Agent"""

    # 1.初始化模型
    model = init_chat_model(
        model=settings.llm.chat_model,
        model_provider="deepseek",
        api_key=settings.llm.api_key,
        extra_body={"thinking": {"type": "disabled"}},
    )

    # 2.创建Agent
    agent = create_agent(
        model=model,
        tools=[query_candidate_products,query_product_clause],
        system_prompt=SYSTEM_PROMPT,
        checkpointer=True,
    )
    logger.info("保险顾问Agent初始化成功~✅️")
    return agent
```

### 接入

```Python
from app.agents.insurance_advisor import init_insurance_advisor


def init_insurance_orchestrator(
    checkpointer: AsyncPostgresSaver,
):
    builder = StateGraph(
        InsuranceAgentState,
        context_schema=InsuranceAgentContext,
    )
    builder.add_node("route", route_node)
    builder.add_node("chitchat", init_chitchat_agent())
    builder.add_node("recommendation_plan", init_insurance_advisor())
    builder.add_node("claim", claim_node)
    builder.add_node("human_handoff", human_handoff_node)
    builder.add_node("fallback", fallback_node)

    builder.add_edge(START, "route")
    builder.add_edge("chitchat", END)
    builder.add_edge("recommendation_plan", END)
    builder.add_edge("claim", END)
    builder.add_edge("human_handoff", END)
    builder.add_edge("fallback", END)

    return builder.compile(checkpointer=checkpointer)
```

## stream处理subgraph消息

### 自定义stream处理逻辑

不使用官方的`stream.messages`，而是自定义`stream`的处理逻辑。

  

不过，stream的数据格式比较复杂，核心信息有：

```Python
# messages类型event
{
    "method": "messages",
    "params": {
        "namespace":"recommendation_plan",
        "timestamp": 1787117130112, 
        "data": ( # message类型事件，data是tuple格式
            # tuple的第一个位置可能是dict，也可能是AIMessage（手动返回AIMessage的情况）
            {"event": "content-block-delta", "delta": {"type": "text-delta", "text": "你好"}},
            {"thread_id": "973773a6-4e67-48f1-973a-6592bbff464b", ...}
        ),
    },
    "seq": 416,
    "type": "event"
}

# custom类型event
{
    "method": "values",
    "params": {
        "namespace":"chitchat",
        "timestamp": 1787117130112, 
        "data": {}, # custom类型事件，data格式由事件发起者决定，不确定类型
    },
    "seq": 416,
    "type": "event"
}
```

  

自定义stream处理就需要手动解析`event`信息，判断`event`的`method`类型，根据类型处理不同类型数据。这种做法的好处是不管是主Graph还是子Graph的event都可以统一处理。

  

例如，我们要统一处理主Graph和子Graph的消息，就可以修改`app.modules.chat.service.py`，完整代码如下：

```Python
from collections.abc import AsyncIterator
from fastapi.sse import ServerSentEvent
from langchain_core.messages import HumanMessage
from langgraph.graph.state import CompiledStateGraph
from langgraph.stream import CustomTransformer
from sqlalchemy.ext.asyncio import AsyncSession

from app.modules.chat.schemas import ChatRequest
from app.modules.chat_thread.exceptions import ChatThreadNotFoundError
from app.modules.chat_thread.repository import ChatThreadRepository
from app.core.logging import get_logger
logger = get_logger(__name__)

class ChatService:
    def __init__(self, session: AsyncSession, agent: CompiledStateGraph):
        self.repository = ChatThreadRepository(session)
        self.agent = agent

    async def stream_chat(
        self,
        user_id: int,
        request: ChatRequest,
    ) -> AsyncIterator[ServerSentEvent]:
        # 1.校验会话是否属于当前用户
        thread = await self.repository.find_owned(
            request.thread_id,
            user_id,
        )
        if thread is None:
            raise ChatThreadNotFoundError

        # 2.校验通过后，调用Agent

        # 2.1.准备Agent输入
        _input = {"messages": [HumanMessage(content=request.message)]}
        config = {"configurable": {"thread_id": str(request.thread_id)}}

        # 2.2.使用v3协议获取异步事件流
        response= await self.agent.astream_events(
            _input,
            config,
            version="v3",
        )

        async for event in response:
            method = event['method']
            # 判断事件类型，可以是messages、interrupts等等
            if method == 'messages':
                data = event['params']['data'][0]
                if isinstance(data, AIMessage):
                    yield ServerSentEvent(data=data.text, event="message")
                elif data.get('delta') and data['delta'].get('text'):
                    yield ServerSentEvent(data=data['delta'].get('text'), event="message")

        # 2.6.返回结束标识
        yield ServerSentEvent(data="[DONE]", event="done")
```

### 使用stream.subgraphs

## 子父图state优化

### 如果子图和父图想要实现某些数据的共享, 需要在各自的state中定义相同的属性
%%w=518%%

### 子图的state直接继承父图的state, 将来子图就可以直接使用父图中的数据
%%w=478%%
````
