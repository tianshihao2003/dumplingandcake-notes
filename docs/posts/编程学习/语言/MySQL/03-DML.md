---
mindmap: true
icon: lucide:mindmap-tree
cover: false
date: 2026-12-19
title: "03-DML"
---

````mindmap
---
mindmap-title: "03-DML"
---
## 介绍

### DML英文全称是Data Manipulation Language(数据操作语言)，用来对<mark style="background:#d3f8b6">数据库中表的数据</mark>记录进行增、删、改操作。

## 添加(insert)

### 指定字段添加数据

```SQL
insert into 表名 (字段名1, 字段名2) values (值1, 值2);
```

### 全部字段添加数据

```SQL
insert into 表名 values (值1, 值2, ...);
```

### 批量添加数据（指定字段）

```SQL
insert into 表名 (字段名1, 字段名2) values (值1, 值2), (值1, 值2);
```

### 批量添加数据（全部字段）

```SQL
insert into 表名 values (值1, 值2, ...), (值1, 值2, ...);
```

### 注意事项
- 添加数据时，数据<mark style="background:#d3f8b6">类型要匹配</mark>
- 添加日期时，日期可以使用字符串传值
- 添加全部字段数据时，如果没有写明字段，默认要给每一个字段传值 %%w=449%%
- 批量添加数据时，每一条数据在一个小括号中，括号之间使用<mark style="background:#d3f8b6">逗号分隔</mark> %%w=465%%
- 字符串和日期型数据应该包含在引号中
- 插入的数据大小，应该在字段的规定范围内

## 修改(update)

```SQL
update 表名 set 字段名1 = 值1 , 字段名2 = 值2 , .... [where 条件] ;
```

## 删除(delete)

```SQL
delete from 表名  [where  条件] ;
```

### **注意事项**
- DELETE 语句的条件可以有，也可以没有，如果没有条件，则会<mark style="background:#d3f8b6">删除整张表的所有数据。</mark> %%w=569%%
- DELETE 语句<mark style="background:#d3f8b6">不能删除某一个字段的</mark>值(可以使用UPDATE，将该字段值置为NULL即可)。 %%w=563%%
- 当进行删除全部数据操作时，如果提示询问是否确认删除所有数据，直接点击Execute即可。 %%w=590%%
````
