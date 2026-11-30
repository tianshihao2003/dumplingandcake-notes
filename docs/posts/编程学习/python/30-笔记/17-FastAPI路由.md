---
title: "17-FastAPI路由"
date: 2026-11-30
cover: false
---
## APIRouter

介绍：APIRouter 是 FastAPI 官方推荐的“路由组织器”，用于将<mark style="background:#d3f8b6">不同功能的接口拆分到独立文件</mark>中，最后像拼图一样<mark style="background:#d3f8b6">整合到主应用</mark>，既保持了代码整洁，又保留了 FastAPI 的全部强大功能。

### 两步走

1. 创建 APIRouter 路由对象 （路由对象的用法，与FastAPI基本都是一样的）。
   router = APIRouter(prefix="/前缀", tags=["tag"])
2. 在主应用中包含自定义的 APIRouter 路由。
   app.include_router(router_name)

### 实现
```py
router = APIRouter(prefix="/api", tags=["伴侣预设信息"]) 

@router.get("/presets",summary="伴侣预设信息预览")
async def load_presets(session: AsyncSession = Depends(get_session))->ApiResponse:
	return []
	
# 主应用
# 导包、添加
app.include_router(router)
```
- @app.get("/api/presets")-->@router.get("/api/presets")
- APIRouter()的括号中可提取路由函数中的内容，比如：
	- tags=[""]
	- /api/presets
- 可以把 APIRouter 可以看做成一个 "迷你版的 FastAPI 类"