---
title: "04-保险顾问Agent"
date: 2026-12-08
cover: false
---
# 思维导图


# 笔记

## **Checkpointer**对象

### 基于InMemorySaver实现

- 作用：保存 Agent 的会话状态
    
- 数据只保存在当前进程中
    

```Python
from langgraph.checkpoint.memory import InMemorySaver
# 1.准备和加载环境变量

# 2.初始化模型

#3.准备工具

#4.构建agent
agent = create_agent(
    model = model,
    tools=tools,
    checkpointer=InMemorySaver(),
)
#5.发送消息前，配置thread_id
config = {"configurable":{"thread_id":"thread1"}}

#6.第一次发送消息
response = agent.invoke(
    {"messages":[HumanMessage(content="我喜欢玩的游戏为斗地主")]},
    config)
print(response["messages"][-1].content)

#7.第二次发送消息
response = agent.invoke({
    "messages":[HumanMessage(content="我喜欢玩的游戏是什么？")]
},config)
print(response["messages"][-1].content)
```

其他实现的相关文档：https://docs.langchain.com/oss/python/langgraph/persistence#checkpointer-libraries

### PostgreSQL Checkpointer

```Bash
uv add langgraph-checkpoint-postgres "psycopg[binary,pool]"
```

#### 配置数据库的链接

介绍：SQLAlchemy 使用 `asyncpg` 驱动，而 PostgreSQL Checkpointer 使用 `psycopg` 驱动。二者访问的是同一个数据库，但连接地址的协议不同

|使用位置|连接协议|示例|
|---|---|---|
|SQLAlchemy|`postgresql+asyncpg`|`postgresql+asyncpg://insurance:***@localhost:5432/insurance`|
|PostgreSQL Checkpointer|`postgresql`|`postgresql://insurance:***@localhost:5432/insurance`|

**修改现有配置生成两种链接地址**

- 修改 `app.core.config.py` 中的 `DatabaseSettings`
    
- 思路：先抽取一个创建连接地址的私有方法，再分别定义 `url` 和 `checkpoint_url`
    

优化前：

```Python
class DatabaseSettings(EnvSettings):
    """数据库相关设置"""
    ...
    # SQLAlchemy
    @computed_field
    @property
    def url(self) -> str:
        # 自动拼接URL路径
        return PostgresDsn.build(
            scheme="postgresql+asyncpg",
            host=self.host,
            port=self.port,
            username=self.user,
            password=self.password
        ).encoded_string()
    
    # PostgreSQL Checkpointer
    @computed_field
    @property
    def checkpoint_url(self) -> str:
        # 自动拼接URL路径
        return PostgresDsn.build(
            scheme="postgresql",
            host=self.host,
            port=self.port,
            username=self.user,
            password=self.password
        ).encoded_string()
```

优化后：

**优化后的自行学习【动脑思考一下】**

```Python
class DatabaseSettings(EnvSettings):
    """数据库相关设置"""

    host: str = Field(alias="DB_HOST", default="localhost")
    port: int = Field(alias="DB_PORT", default=5432)
    name: str = Field(alias="DB_NAME", default="insurance")
    user: str = Field(alias="DB_USER", default="insurance")
    password: str = Field(alias="DB_PASSWORD", default="insurance123")
    echo: bool = Field(alias="DB_ECHO", default=False)
    pool_size: int = Field(alias="DB_POOL_SIZE", default=5)
    max_overflow: int = Field(alias="DB_MAX_OVERFLOW", default=10)
    pool_timeout: int = Field(alias="DB_POOL_TIMEOUT", default=30)
    pool_recycle: int = Field(alias="DB_POOL_RECYCLE", default=1800)

    def build_url(self, scheme: str) -> str:
        return PostgresDsn.build(
            scheme=scheme,
            host=self.host,
            port=self.port,
            username=self.user,
            password=self.password,
            path=self.name,
        ).encoded_string()

    @computed_field
    @property
    def url(self) -> str:
        return self.build_url("postgresql+asyncpg")

    @computed_field
    @property
    def checkpoint_url(self) -> str:
        return self.build_url("postgresql")
```

#### 初始化PostgreSql连接池【固定代码模板】

```Python
from langchain.agents import create_agent
from langchain.chat_models import init_chat_model
from langchain_core.messages import HumanMessage

from psycopg.rows import dict_row
from psycopg_pool import AsyncConnectionPool
from langgraph.checkpoint.postgres.aio import AsyncPostgresSaver
from app.core.config import settings
from dotenv import load_dotenv

load_dotenv()

# 创建连接池
checkpoint_pool = AsyncConnectionPool(
    conninfo=settings.db.checkpoint_url,
    min_size=1,  # 池最小连接数
    max_size=5,  # 池最大连接数
    kwargs={
        "autocommit": True,  # 自动提交事务
        "prepare_threshold": 0,  # 不做预准备sql
        "row_factory": dict_row,  # 查询结果以dict返回
    },
    open=False,  # 不自动创建连接
)
# 初始化连接
await checkpoint_pool.open()
# 等待连接池就绪
await checkpoint_pool.wait()

# 初始化checkpointer
checkpointer = AsyncPostgresSaver(checkpoint_pool)
# 自动建表（与checkpointer存储有关的表）
await checkpointer.setup()
```

**说明**：由于`AsyncPostgresSaver`底层采用的是`psycopg`驱动，与SqlAlchemy底层不一样，所以需要一个独立的连接池。

  

psycopg连接池参数说明：

- `open=False` 表示创建对象时不立即连接数据库，随后通过 `open()` 显式打开连接池
    
- `wait()` 会等待连接池中的最小连接数准备完成，数据库连接失败时可以在这里尽早发现问题。
    
- `autocommit=True` 和 `row_factory=dict_row` 是 PostgreSQL Checkpointer 的要求
    
- `prepare_threshold=0` 则与官方连接方式保持一致。
    

  

`await checkpointer.setup()`会在数据库中创建 Checkpointer 所需的表结构。该方法具有幂等性，重复执行不会重复创建表，因此可以在应用启动时调用。

数据库中自动创建的表：

![](https://my.feishu.cn/space/api/box/stream/download/asynccode/?code=MzNjM2ExNzY4YjdjZTlmMmUyNTkzYWNiNGY1OTdhZGZfZlhqT1phT0V4SThncG5UbDNDeVBwaUdvSW9rU2NDR3lfVG9rZW46UFlHQmJoeHRTb1NDZm94NDNoRGNxQkNkbjhQXzE3OTY3MjU4ODU6MTc5NjcyOTQ4NV9WNA&add_watermark=true&scene_type=CCM)

  

创建一个基础 Agent，并把 Checkpointer 传给 `create_agent()`：

```Python
# 初始化模型

# 创建Agent
agent = create_agent(
    model=model,
    tools=[],
    checkpointer=checkpointer,
)
# 配置thread_id
config = {"configurable": {"thread_id": "thread_222"}}
# 第一次发送消息
result = await agent.ainvoke(
    {"messages": [HumanMessage(content="我叫小明，今年38岁。")]},
    config=config,
)
print(result["messages"][-1].content)

# 第二次，询问信息
result = await agent.ainvoke(
    {"messages": [HumanMessage(content="我今年多大？")]},
    config=config,
)
print(result["messages"][-1].content)
```

- _checkpointer创建的时候是异步的所以发送消息的时候要加await_
    

### FastAPI管理Checkpointer生命周期

#### 封装Checkpointer

`app.infra.checkpointer.py`

```Python
from langgraph.checkpoint.postgres.aio import AsyncPostgresSaver
from psycopg.rows import dict_row
from psycopg_pool import AsyncConnectionPool

from app.core.config import settings
from app.core.logging import get_logger

logger = get_logger(__name__)

# 0.创建checkpointer专用连接池
checkpoint_pool = AsyncConnectionPool(
    conninfo=settings.db.checkpoint_url,
    min_size=1,  # 池最小连接数
    max_size=5,  # 池最大连接数
    kwargs={
        "autocommit": True,  # 自动提交事务
        "prepare_threshold": 0,  # 不做预准备sql
        "row_factory": dict_row,  # 查询结果以dict返回
    },
    open=False,  # 不自动创建连接
)


async def init_checkpointer() -> AsyncPostgresSaver:
    """初始化checkpointer"""
    
    # 1.初始化连接池
    await checkpoint_pool.open() # 初始化连接
    await checkpoint_pool.wait() # 等待连接池就绪

    # 2.创建checkpointer
    checkpointer = AsyncPostgresSaver(checkpoint_pool)
    await checkpointer.setup()
    logger.info("Checkpointer初始化成功~✅️")
    return checkpointer


async def close_checkpointer() -> None:
    """关闭Checkpointer连接池"""
    await checkpoint_pool.close()
    logger.info("Checkpointer连接池已关闭")
```

**说明**：

- 这里把连接池定义成模块级对象，是为了让整个应用只创建一份。而且这里`open=False`，并不会立刻创建连接，而是在`init_checkpointer`中才利用`open()`初始化连接。
    
- `init_checkpointer()` 初始化连接，并等待连接池就行，然后返回初始化后的 Checkpointer，后面创建保险顾问 Agent 时会继续使用这个返回值。应该在项目启动时执行。
    
- `close_checkpointer()`负责管理连接池，应该在项目停止前执行
    

#### 管理生命周期

- 导入Checkpointer
    
- 修改 `lifespan()`
    

```Python
@asynccontextmanager
async def lifespan(app: FastAPI):
    logger.info(f"【{settings.app.name}】应用启动中...")

    from app.infra.database import check_database, close_database

    try:
        # 1.检查业务数据库连接
        await check_database()
        # 2.初始化Checkpointer
        checkpointer = await init_checkpointer()
        yield
    finally:
        logger.info("应用关闭中... ")
        # 3.关闭Checkpointer连接池
        await close_checkpointer()
        # 4.关闭SQLAlchemy连接池
        await close_database()
```

#### 事件循环错误【了解，知道怎么处理就行】

```Python
"""
重启测试项目，应该会看到错误信息：
error connecting in 'pool-1': Psycopg cannot use the 
'ProactorEventLoop' to run in async mode. Please use 
a compatible event loop, for instance by setting 
'asyncio.set_event_loop_policy(WindowsSelectorEventLoopPolicy())'

indows 下 Psycopg 的异步连接不能运行在 ProactorEventLoop 上，
必须使用 SelectorEventLoop。而当前版本的 Uvicorn 会在 Windows 
下显式创建 ProactorEventLoop，从而绕过全局事件循环策略。
所以，我们需要在启动 Uvicorn 时，判断当前系统是否是Windows：
如果是Windows，直接通过导入字符串 asyncio:SelectorEventLoop 指定事件循环类；
Linux 环境继续使用 Uvicorn 的默认配置即可。

修改 app.main.py 底部的启动代码。在 Windows 下通过导入字符串把 SelectorEventLoop 交给 Uvicorn，其他系统仍然使用默认配置：
"""
if __name__ == "__main__":
    uvicorn.run(
        "app.main:app",
        host=settings.app.host,
        port=settings.app.port,
        reload=False,
        loop= "asyncio:SelectorEventLoop" if sys.platform == "win32" else "auto",
    )
```

## Agent

### 初始化

app.agent.insurance_advisor.py文件内容：

- 定义系统提示词
    
- 定义初始化Agent方法
    
    - 初始化模型
        
    - 创建Agent
        
    - 打印日志
        
    - 返回agent对象
        

```Python
from langchain.agents import create_agent
from langchain.chat_models import init_chat_model
from langgraph.checkpoint.postgres.aio import AsyncPostgresSaver

from app.core.config import settings
from app.core.logging import get_logger
logger = get_logger(__name__)


SYSTEM_PROMPT = """
你是“安心保”的智能保险顾问。
你需要使用专业、准确、容易理解的语言回答用户的保险问题。
当信息不足时，应先向用户追问，不要编造保险产品或保障内容。
"""


def init_insurance_agent(checkpointer: AsyncPostgresSaver):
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
        tools=[],
        system_prompt=SYSTEM_PROMPT,
        checkpointer=checkpointer,
    )
    logger.info("保险顾问Agent初始化成功~✅️")
    return agent
```

### 交给FastAPI管理

- 导入初始化函数
    
- 修改lifespan()
    
- 在 Checkpointer 初始化完成后创建 Agent，并保存到`app.state.agent`
    

```Python
@asynccontextmanager
async def lifespan(app: FastAPI):
    logger.info(f"【{settings.app.name}】应用启动中...")

    from app.infra.database import check_database, close_database

    try:
        # 1.检查业务数据库连接
        await check_database()

        # 2.初始化Checkpointer
        checkpointer = await init_checkpointer()

        # 3.初始化保险顾问Agent
        app.state.agent = init_insurance_agent(checkpointer)

        yield
    finally:
        logger.info("应用关闭中... ")

        # 4.关闭Checkpointer连接池
        await close_checkpointer()

        # 5.关闭SQLAlchemy连接池
        await close_database()
```

说明：

- `app.state` 是FastAPI的共享状态，用来保存与当前 FastAPI 应用实例共同存在的对象。
    
- 后面实现对话接口时，可以通过 `request.app.state.agent` 获取这里创建的 Agent，不需要重新初始化。