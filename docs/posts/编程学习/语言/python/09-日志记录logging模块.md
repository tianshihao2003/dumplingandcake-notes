---
title: "09-日志记录logging模块"
date: 2026-11-30
cover: false
---

**python官方:** 使用logging模块 【灵活控制开关、记录日志的输出时间】

三个步骤:
- 导入 logging 模块: import logging
- 配置 logging 的基础配置 （日志级别、日志格式）
```py
ogging.basicConfig(
	level=logging.INFO,
	format="%(asctime)s - %(levelname)s - [%(filename)s:%(lineno)d] - %(message)s" )
```
- 记录日志
```py
logging.info("访问首页~")

logging.error("msg")
```
**日志级别：**

- 日志级别就是日志信息贴上的"重要性标签"
- 常见级别有：DEBUG、INFO、WARNING、ERROR、FATAL（日志级别依次升高）。
- 常规日志: INFO
- 错误或异常日志: ERROR
- 关闭日志: FATAL