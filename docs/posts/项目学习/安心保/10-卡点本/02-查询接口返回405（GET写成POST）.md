---
title: "02-查询接口返回405（GET写成POST）"
date: 2026-12-04
cover: false
---
## 现象

```
GET /api/v1/chat-threads   405 Method Not Allowed
```

405 说明路径存在，方法不对。

## 原因

1. 装饰器写成了 `@chat_thread_router.post("")`，应为 `.get`。
2. `response_model=ChatThreadResponse`，但返回的是列表，应为 `list[ChatThreadResponse]`。

## 修复

```python
@chat_thread_router.get("", response_model=list[ChatThreadResponse])
async def get_chat_threads(
    user_id: Annotated[int, Header(alias="x-user-id")],
    service: ChatThreadService = Depends(get_service),
):
    return await service.get_chat_threads(user_id)
```
