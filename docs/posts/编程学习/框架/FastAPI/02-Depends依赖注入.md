---
mindmap: true
icon: lucide:mindmap-tree
mindmap-theme: business
cover: false
date: 2026-12-19
title: "02-Depends依赖注入"
---

````mindmap
---
mindmap-theme: "business"
mindmap-title: "02-Depends依赖注入"
---
## 一句话介绍
%%w=147%%

Depends 是 FastAPI 的依赖注入机制，用于在<mark style="background:#d3f8b6">路由处理函数执行前自动获取所需的资源或执行初始化逻辑</mark>，实现"声明式依赖"。

## 步骤

### 定义函数
- 定义一个函数负责管理创建会话的session = session_factory()代码行 %%w=466%%
	```Python
	# 每一个接口都需要获取会话，和关闭会话，所以将会话的获取和关闭，提取到一个公共函数中
	async def manage_session():
	    logging.info("开始获取会话========================")
	    session = session_factory()
	    #在执行接口的业务过程中，如果接口有异常，进行异常的捕获
	    #捕获到异常后，进行事务的回滚操作
	    #回滚后，将捕获到的异常再次抛出，让异常处理器去处理该异常
	    #finally定义会话关闭的操作，保证session一定关闭
	    try:
	        yield session
	    except Exception as e:
	        await session.rollback()  # 事务的回滚
	        raise  #抛出异常
	    finally:
	        await session.close()
	        logging.info("关闭会话==================================")
	```
	- yield
		- 作用1：返回结果给调用者
		- 作用2：暂停当前函数，接口的逻辑执行结束之后，往后继续执行该函数 %%w=471%%
	- raise
		- 抛出异常让异常处理器去处理该异常
	- finally
		- 定义会话关闭的操作，保证session一定关闭

### 注入方法
- session: AsyncSession = Depends(manage_session) %%w=371%%
	```Python
	@app.get("/api/presets",summary="伴侣预设信息预览")
	async def load_presets(session: AsyncSession = Depends(manage_session)):
	    return []
	```
- 拆解
	- **`session` —— 参数名**
	- **`: AsyncSession` —— 类型注解**
	- **`= Depends(manage_session)` —— 依赖注入（核心）** %%w=339%%
````
