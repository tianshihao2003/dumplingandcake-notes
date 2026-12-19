---
title: "18-FastAPI生命周期"
date: 2026-11-30
cover: false
---
## 思考：关于数据库连接池初始化的时机?

1. 直接定义时，导入模块就直接被执行创建。可能存在资源的浪费
2. 解决：在项目 **"真正启动"** 和 **"真正关闭"** 的时候进行创建和销毁

## 介绍

在FastAPI中，**生命周期**（Lifespan）指的是应用程序**从启动到关闭的整个过程**。
在这个过程中，我们可以在两个关键时机执行自定义的代码：
1. 启动时（Startup）：在应用程序开始接收请求之前执行
2. 关闭时（Shutdown）：在应用程序停止接收请求之后执行

## 入门程序

- `lifespan`参数
- `@asynccontextmanager`装饰器，将普通函数转换为**异步上下文管理器**
```Python
@asynccontextmanager
async def start_and_stop(app: FastAPI):
    print("项目启动 ~ , 准备环境, 加载资源 ~")
    yield
    print("项目结束 ~ , 清理环境, 释放资源 ~")

#1．创建FastAPI实例
app=FastAPI(title="AI智能伴侣", description="AI智能伴侣演示的案例", version="V1.0", lifespan=start_and_stop)
```

## 讲义案例优化思路

1. 将案例中的创建引擎和会话工厂的代码放进一个函数中，然后主函数使用@asynccontextmanager装饰器定义一个函数配合yield操作函数进行引擎的开启和关闭。
2. 在FastAPI实例中要添加lifespan参数，比如入门程序的`lifespan=start_and_stop`