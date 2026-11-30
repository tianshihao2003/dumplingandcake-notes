---
title: "12-Restful开发规范"
date: 2026-11-30
cover: false
---

**基于REST风格URL如下：**

- `http://localhost:8080/api/users/1` GET
- `http://localhost:8080/api/users` POST
- `http://localhost:8080/api/users` PUT
- `http://localhost:8080/api/users/1` DELETE

> [!note] 注意
>描述模块的功能通常使用复数，也就是加s的格式来描述，表示此类资源，而非单个资源。如：users、emps、books…

在REST风格的URL中，通过四种请求方式，来操作数据的增删改查。

- `GET` ： 查询
- `POST` ：新增
- `PUT` ： 修改
- `DELETE` ：删除