---
title: "03-LangChain"
date: 2026-12-06
cover: false
---
# 思维导图
[飞书链接](https://ocn0tgqr5oz2.feishu.cn/wiki/BOR8wmMSxiq6hkkry2AcvtRrncd#doxcnVWgZDEcR5PnWwqr5iVKiyc)
![](https://img.tsh520.cn/file/notes/learning/FALyiOMt.webp)
# 笔记

## 相关代码

### 通信协议拓展
MCP说明可以参考Anthropic公司的MCP官方文档：
https://modelcontextprotocol.io/docs/getting-started/intro
有关通信协议可以查看：
https://modelcontextprotocol.io/specification/2025-11-25/basic/transports

### 标准mcp配置和LangChain配置的差异
#### 标准MCP配置
```JSON
{
  "mcpServers": {
    "time-mcp": {
      "args": [
        "-y",
        "time-mcp"
      ],
      "command": "npx"
    }
  }
}
```

#### LangChain的MCP配置
```JSON
client = MultiServerMCPClient(
    {
        "time-mcp": {
            "transport": "stdio",
            "args": [
                "-y",
                "time-mcp"
            ],
            "command": "npx"
        }
    }
)
```

### 定义mcp client
[魔塔社区](https://modelscope.cn/mcp/servers/zac2ma/Time-MCP)
#### 本地
例如：Time MCP
```py
mcp client_ client = MultiServerMCPClient( 
	{ 
		"time-mcp": { 
			"transport": "stdio", 
			"args": [ "-y", "time-mcp" ], 
			"command": "npx" 
			} 
	} 
)
```
#### http
例如：12306MCP
```py
client_12306 = MultiServerMCPClient(
	{ 
		"12306": { 
			"transport": "streamable_http", 
			"url": "https://mcp.api-inference.modelscope.net/21bc03aedd4c42/mcp" 
			} 
	}
)
```


#### 拉取调用

```py
# 用client拉取
tool_ tools = await client_12306.get_tools()

# 创建Agent，绑定模型和工具
 agent = create_agent(model=model, tools=tools)

# 由于MCP的Tool是异步的，所以必须用ainvoke调用Agent，是异步调用
response = await agent.ainvoke( 
	{
		"messages": [HumanMessage("帮我查一下下周四从北京到杭州的高铁")]
	}
)
```


### 在**Notebook**运行，可能出现事件循环错误加的判断逻辑

```Python
import sys
import asyncio

# Fix for Windows issues in Jupyter notebooks
if sys.platform == "win32":
    # 1. Use ProactorEventLoop for subprocess support
    if not isinstance(asyncio.get_event_loop_policy(), asyncio.WindowsProactorEventLoopPolicy):
        asyncio.set_event_loop_policy(asyncio.WindowsProactorEventLoopPolicy())

    # 2. Redirect stderr to avoid fileno() error when launching MCP servers
    if "ipykernel" in sys.modules:
        sys.stderr = sys.__stderr__
```



## LangChain的介绍

LangChain框架的核心就是便捷的开发、调试、评估、部署Agent。

Agent是一种使用大语言模型（LLM）来决定应用程序控制流的系统。

### 和LLM的区别

|**特性**|**传统聊天机器人/LLM**|**AI Agent**|
|---|---|---|
|**交互模式**|被动响应，问一句答一句|主动规划，以目标为导向|
|**执行力**|停留在文本生成层面|能操作软件、发送邮件、分析数据等...|
|**自主性**|需要人类给出详细步骤|只需给定最终目标，自主寻找路径|

**总结如下：**

- LLM = 聪明的大脑（只能对话，给出建议）
- Agent = 聪明的大脑 + 工具（手脚）+ 知识库 + 会话记忆管理 （不仅可以对话，还可以调用工具）

## ToolCalling(工具调用)

介绍：工具的本质就是函数


**总结：** 我们只需要这么几件事情：
- 在调用LLM时传入toos参数，把工具信息发给LLM
- 在LLM返回结果中找到tool_calls，找到要调用的函数的 函数名 和 参数，然后调用 该函数
- 把调用函数的结果发给LLM，让LLM生成自然语言回答




