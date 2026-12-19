---
mindmap: true
icon: lucide:mindmap-tree
cover: false
date: 2026-12-19
title: "01-MySQL基础知识"
---

```mindmap
---
mindmap-title: "01-MySQL基础知识"
---
## MySQL 概述

### 数据库 DB

### 数据库管理系统 DBMS

### SQL 结构化查询语言

### 社区版 8.0.34

### 常见库：Oracle / MySQL / SQL Server / PostgreSQL / SQLite
%%w=411%%

## 数据模型

### 关系型 = 二维表

### 非关系型如 Redis

### 服务器 → 库 → 表 → 行

## SQL 与 DDL

### 四类：DDL / DML / DQL / DCL

### 库操作
- `show databases`
- `select database()`
- `create database`
- `use 库名`
- `drop database`
- `database` 与 `schema` 同义

### 建表
- `create table 表名(...)`
- 字段 类型 约束 comment
- 最后一列不加逗号

### 约束
- `primary key` 主键
- `not null` 非空
- `unique` 唯一
- `default` 默认值
- `foreign key` 外键

### 主键自增
- `auto_increment`
- 从 1 开始
- 删除后不回收编号

## 图形化工具 DataGrip

### 新建数据源选 MySQL

### 端口默认 3306

### 下载驱动需联网

### 测试连接

### 自带系统库不要删
```
