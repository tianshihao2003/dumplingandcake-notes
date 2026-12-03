---
title: "14-MySQL数据库命令"
date: 2026-12-02
cover: false
---

# DDL

## 介绍
DDL英文全称是Data Definition Language(数据定义语言)，用来定义数据库对象(数据库、表)。

## 库操作
### 查询所有数据库

```mysql
show databases;
```

### 查询当前数据库

```SQL
select database();

使用某一个数据库
use 数据库名;
```

### 创建数据库

- if not exists：如果不存在
- default charset 字符集

```SQL
create database [ if not exists ] 数据库名  [default charset utf8mb4];     

create database 数据库名;
```

创建数据库时，可以不指定字符集。 因为在MySQL8版本之后，默认的字符集就是 utf8mb4

### 使用数据库（切换）

```SQL
use 数据库名;
```

### 删除数据库

- if exists：如果存在

```SQL
drop database [ if exists ] 数据库名 ;
```

## 表操作

### 创建

- `[]`中的内容为可选参数
- 最后一个字段后面没有逗号

```SQL
create table  表名(
        字段1  字段1类型 [约束]  [comment  字段1注释 ],
        字段2  字段2类型 [约束]  [comment  字段2注释 ],
        ......
        字段n  字段n类型 [约束]  [comment  字段n注释 ] 
) [ comment  表注释 ] ;
```


### 约束

- 作用在表中字段上的规则
- 保证数据库中数据的正确性、有效性和完整性
- 在MySQL数据库当中，提供了以下5种约束：

| 约束   | 描述                       |
| ---- | ------------------------ |
| 非空约束 | 限制该字段值不能为null            |
| 唯一约束 | 保证字段的所有数据都是唯一、不重复的       |
| 主键约束 | 主键是一行数据的唯一标识，要求非空且唯一     |
| 默认约束 | 保存数据时，如果未指定该字段值，则采用默认值   |
| 外键约束 | 让两张表的数据建立连接，保证数据的一致性和完整性 |

### 关键字：auto_increment（自动增长）

- 每次插入新的行记录时，数据库自动生成id字段(主键)下的值
- 具有auto_increment的数据列是一个正数序列开始增长(从1开始自增)

### 查询所有表

```mysql
show tables;
```

### 查看指定的表结构

```mysql
desc 表名 ; 
-- 可以查看指定表的字段、字段的类型、
-- 是否可以为NULL、是否存在默认值等信息
```

### 查询指定表的建表语句

```mysql
show create table 表名 ;
```

### 添加字段

```mysql
alter table 表名 add 字段名 类型(长度) [comment 注释] [约束];
```

### 修改字段

```mysql
alter table 表名 modify 字段名 新数据类型(长度);
```

### 修改字段名、字段类型

```mysql
alter table 表名 change 旧字段名 新字段名 类型(长度) [comment 注释] [约束];
```

### 删除字段

```mysql
alter table 表名 drop 字段名;
```

### 修改表名

```mysql
rename table 表名 to 新表名;
```

### 删除表结构

```mysql
drop table [ if exists ] 表名;
```

# DML

## 介绍

DML英文全称是Data Manipulation Language(数据操作语言)，用来对<mark style="background:#d3f8b6">数据库中表的数据</mark>记录进行增、删、改操作。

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
- 添加全部字段数据时，如果没有写明字段，默认要给每一个字段传值
- 批量添加数据时，每一条数据在一个小括号中，括号之间使用<mark style="background:#d3f8b6">逗号分隔</mark>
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

**注意事项:**

- DELETE 语句的条件可以有，也可以没有，如果没有条件，则会<mark style="background:#d3f8b6">删除整张表的所有数据。</mark>
- DELETE 语句<mark style="background:#d3f8b6">不能删除某一个字段的</mark>值(可以使用UPDATE，将该字段值置为NULL即可)。
- 当进行删除全部数据操作时，如果提示询问是否确认删除所有数据，直接点击Execute即可。

# DQL

## 介绍

DQL英文全称是Data Query Language(数据查询语言)，用来<mark style="background:#d3f8b6">查询数据库表中</mark>的记录。

## 语法(select)

```SQL
SELECT
        字段列表
FROM
        表名列表
WHERE
        条件列表
GROUP  BY
        分组字段列表
HAVING
        分组后条件列表
ORDER BY
        排序字段列表
LIMIT
        分页参数
```

### 基本查询

```SQL
-- 查询多个字段
select 字段1, 字段2, 字段3 from  表名;
```

```SQL
-- 查询所有字段
select *  from  表名;
```

```SQL
-- 设置别名
select 字段1 [ as 别名1 ] , 字段2 [ as 别名2 ]  from  表名;
```

```SQL
-- 去除重复记录
select distinct 字段列表 from  表名;
```
### 条件查询

```SQL
select  字段列名  from   表名   where   条件列表 ; 
-- 条件列表：意味着可以有多个条件
```

#### 构造条件的运算符

比较运算符

| **比较运算符**            | **功能**                  |
| -------------------- | ----------------------- |
| >                    | 大于                      |
| >=                   | 大于等于                    |
| <                    | 小于                      |
| <=                   | 小于等于                    |
| =                    | 等于                      |
| <> 或 !=              | 不等于                     |
| between ... and ...  | 在某个范围之内(含最小、最大值)        |
| in(...)              | 在in之后的列表中的值，多选一         |
| like 占位符             | 模糊匹配(_匹配单个字符, %匹配任意个字符) |
| is null /is not null | 是null                   |
逻辑运算符

| **逻辑运算符** | **功能**                                                                    |
| --------- | ------------------------------------------------------------------------- |
| and 或 &&  | 并且 (多个条件同时成立)                                                             |
| or 或 \|   | 或者 (多个条件任意一个成立) jon = 2 or job = 3 job in (2,3) name = '张三' or gender = 1 |
| not 或 !   | 非 , 不是                                                                    |
#### %占位符

```SQL
SELECT id, name, gender, job, salary, entry_date, create_time, update_time FROM employee WHERE name LIKE '%小%';
```

### 聚合函数

| **函数**  | **功能**        | **介绍**                      |
| ------- | ------------- | --------------------------- |
| count() | 统计数量 count(*) | 按照列去统计有多少行数据                |
| max()   | 最大值           | 计算指定列的数值和，如果不是数值类型，那么计算结果为0 |
| min()   | 最小值           | 计算指定列的最大值                   |
| avg()   | 平均值           | 计算指定列的最小值                   |
| sum()   | 求和            | 计算指定列的平均值                   |
注意 : 聚合函数会忽略空值，对NULL值不作为统计。

```mysql
select 聚合函数 fronm 表名;
```

### 分组查询
- 分组： 按照某一列或者某几列，把相同的数据进行合并输出。
    - 分组其实就是按列进行分类(指定列下相同的数据归为一类)，然后可以对分类完的数据进行合并计算。
    - 分组查询通常会使用聚合函数进行计算。
```SQL
select  字段列表  from  表名  [where 条件]  group by 分组字段名  [having 分组后过滤条件];
```

案例1：根据性别分组 , 统计男性和女性员工的数量
```SQL
-- 输出这组的 gender 值，再用 `count(*)` 数出组里有多少行。
select gender, count(*)
from employee 
-- 按照gender字段进行分组（gender字段下相同的数据归为一组）
group by gender; 
```

案例2：查询入职时间在 '2015-01-01' (包含) 以前的员工 , 并对结果根据职位分组 , 获取员工数量大于等于2的职位

```SQL
select job, count(*)
from employee 
where entry_date <= '2015-01-01'   -- 分组前条件
group by job                      -- 按照job字段分组
having count(*) >= 2;             -- 分组后条件


select job,count(*) from employee where emtry_date <= '2015-01-01' group by job having count(*) >=2
```

**注意事项:**
- 分组之后，查询的字段一般为聚合函数和分组字段，查询其他字段无任何意义
- 执行顺序：where > 聚合函数 > having

**where与having区别（面试题）**
- 执行时机不同：
	- where是分组之前进行过滤，不满足where条件，不参与分组；
	- 而having是分组之后对结果进行过滤。
- 判断条件不同：
	- where不能对聚合函数进行判断，
	- 而having可以。
### 排序查询

- 排序方式：
    - ASC ：升序（默认值）
    - DESC：降序

```SQL
select  字段列表  
from   表名   
order  by  字段1  排序方式1 , 字段2  排序方式2 … ;
```

注意事项：如果是多字段排序，当第一个字段值相同时，才会根据第二个字段进行排序

### 分页查询

```SQL
select  字段列表  from  表名  limit  起始索引, 查询记录数 ;
```

**注意事项:**

1. 起始索引从0开始。计算公式 ：起始索引 = （查询页码 - 1）* 每页显示记录数
2. 分页查询是数据库的<mark style="background:#d3f8b6">方言</mark>，不同的数据库有不同的实现，MySQL中是LIMIT
3. 如果查询的是<mark style="background:#d3f8b6">第一页</mark>数据，起始索引可以<mark style="background:#d3f8b6">省略，</mark>直接简写为 <mark style="background:#d3f8b6">limit 条数</mark>

