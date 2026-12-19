---
mindmap: true
icon: lucide:mindmap-tree
cover: false
date: 2026-12-13
title: "05-创建Agent"
---

```mindmap
---
mindmap-title: "05-创建Agent"
---
## 定义系统提示词

## 创建初始化函数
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
```
