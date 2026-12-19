---
mindmap: true
icon: lucide:mindmap-tree
cover: false
date: 2026-12-19
title: "04-DQL"
---

````mindmap
---
mindmap-title: "04-DQL"
---
## 介绍

### DQL英文全称是Data Query Language(数据查询语言)，用来<mark style="background:#d3f8b6">查询数据库表中</mark>的记录。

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
- 查询多个字段
	```SQL
	-- 查询多个字段
	select 字段1, 字段2, 字段3 from  表名;
	```
- 查询所有字段
	```SQL
	-- 查询所有字段
	select *  from  表名;
	```
- 设置别名
	```SQL
	-- 设置别名
	select 字段1 [ as 别名1 ] , 字段2 [ as 别名2 ]  from  表名;
	```
- 去除重复记录
	```SQL
	-- 去除重复记录
	select distinct 字段列表 from  表名;
	```

### 条件查询

```SQL
select  字段列名  from   表名   where   条件列表 ; 
-- 条件列表：意味着可以有多个条件
```

- 构造条件的运算符
	> [!note]
	> 比较运算符
	>
	> | **比较运算符**            | **功能**                  |
	> | -------------------- | ----------------------- |
	> | >                    | 大于                      |
	> | >=                   | 大于等于                    |
	> | <                    | 小于                      |
	> | <=                   | 小于等于                    |
	> | =                    | 等于                      |
	> | <> 或 !=              | 不等于                     |
	> | between ... and ...  | 在某个范围之内(含最小、最大值)        |
	> | in(...)              | 在in之后的列表中的值，多选一         |
	> | like 占位符             | 模糊匹配(_匹配单个字符, %匹配任意个字符) |
	> | is null /is not null | 是null                   |
	> 逻辑运算符
	>
	> | **逻辑运算符** | **功能**                                                                    |
	> | --------- | ------------------------------------------------------------------------- |
	> | and 或 &&  | 并且 (多个条件同时成立)                                                             |
	> | or 或 \|   | 或者 (多个条件任意一个成立) jon = 2 or job = 3 job in (2,3) name = '张三' or gender = 1 |
	> | not 或 !   | 非 , 不是                                                                    |
	> #### %占位符
	>
	> ```SQL
	> SELECT id, name, gender, job, salary, entry_date, create_time, update_time FROM employee WHERE name LIKE '%小%';
	> ```
	
	- 比较运算符
	- 逻辑运算符
	- %占位符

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

> [!note]
> - 分组： 按照某一列或者某几列，把相同的数据进行合并输出。
>     - 分组其实就是按列进行分类(指定列下相同的数据归为一类)，然后可以对分类完的数据进行合并计算。
>     - 分组查询通常会使用聚合函数进行计算。
> ```SQL
> select  字段列表  from  表名  [where 条件]  group by 分组字段名  [having 分组后过滤条件];
> ```
>
> 案例1：根据性别分组 , 统计男性和女性员工的数量
> ```SQL
> -- 输出这组的 gender 值，再用 `count(*)` 数出组里有多少行。
> select gender, count(*)
> from employee 
> -- 按照gender字段进行分组（gender字段下相同的数据归为一组）
> group by gender; 
> ```
>
> 案例2：查询入职时间在 '2015-01-01' (包含) 以前的员工 , 并对结果根据职位分组 , 获取员工数量大于等于2的职位
>
> ```SQL
> select job, count(*)
> from employee 
> where entry_date <= '2015-01-01'   -- 分组前条件
> group by job                      -- 按照job字段分组
> having count(*) >= 2;             -- 分组后条件
>
>
> select job,count(*) from employee where emtry_date <= '2015-01-01' group by job having count(*) >=2
> ```
>
> **注意事项:**
> - 分组之后，查询的字段一般为聚合函数和分组字段，查询其他字段无任何意义
> - 执行顺序：where > 聚合函数 > having
>
> **where与having区别（面试题）**
> - 执行时机不同：
> 	- where是分组之前进行过滤，不满足where条件，不参与分组；
> 	- 而having是分组之后对结果进行过滤。
> - 判断条件不同：
> 	- where不能对聚合函数进行判断，
> 	- 而having可以。

### 排序查询

> [!note]
> - 排序方式：
>     - ASC ：升序（默认值）
>     - DESC：降序
>
> ```SQL
> select  字段列表  
> from   表名   
> order  by  字段1  排序方式1 , 字段2  排序方式2 … ;
> ```
>
> 注意事项：如果是多字段排序，当第一个字段值相同时，才会根据第二个字段进行排序

- order by

### 分页查询

> [!note]
>
> ```SQL
> select  字段列表  from  表名  limit  起始索引, 查询记录数 ;
> ```
>
> **注意事项:**
>
> 1. 起始索引从0开始。计算公式 ：起始索引 = （查询页码 - 1）* 每页显示记录数
> 2. 分页查询是数据库的<mark style="background:#d3f8b6">方言</mark>，不同的数据库有不同的实现，MySQL中是LIMIT
> 3. 如果查询的是<mark style="background:#d3f8b6">第一页</mark>数据，起始索引可以<mark style="background:#d3f8b6">省略，</mark>直接简写为 <mark style="background:#d3f8b6">limit 条数</mark>

- limit
````
