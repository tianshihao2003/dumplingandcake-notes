---
mindmap: true
icon: lucide:mindmap-tree
cover: false
date: 2026-12-19
title: "02-DDL"
---

````mindmap
---
mindmap-title: "02-DDL"
---
## DDL

### 介绍
- DDL英文全称是Data Definition Language(数据定义语言)，用来<mark style="background:#d3f8b6">定义数据库对象(数据库、表)。</mark>

### 库操作
- 查询所有数据库
	```mysql
	show databases;
	```
- 查询当前数据库
	```SQL
	select database();
	```
- 创建数据库
	```SQL
	create database [ if not exists ] 数据库名  [default charset utf8mb4];     

	create database 数据库名;
	```
	- if not exists：如果不存在
	- default charset 字符集
	- 创建数据库时，可以不指定字符集。 因为在MySQL8版本之后，默认的字符集就是 utf8mb4 %%w=589%%
- 使用某一个数据库(切换)
	```SQL
	use 数据库名;
	```
- 删除数据库
	```SQL
	drop database [ if exists ] 数据库名 ;
	```
	- if exists：如果存在

### 表
- 约束
	- 作用在表中字段上的规则
	- 保证数据库中数据的正确性、有效性和完整性
	- 在MySQL数据库当中，提供了以下5种约束
		- 非空约束
			- 限制该字段值不能为null
				- NOT NULL
		- 唯一约束
			- 保证字段的所有数据都是唯一、不重复的
				- UNIQUE
		- 主键约束
			- 主键是一行数据的唯一标识，要求非空且唯一
				- PRIMARY KEY
		- 默认约束
			- 保存数据时，如果未指定该字段值，则采用默认值 %%w=333%%
				- DEFAULT
		- 外键约束
			- 让两张表的数据建立连接，保证数据的一致性和完整性 %%w=358%%
				- 了解即可，平常基本不用
- 关键字
	- auto_increment（自动增长）
		> [!note]
		> - 每次插入新的行记录时，数据库自动生成id字段(主键)下的值
		> - 具有auto_increment的数据列是一个正数序列开始增长(从1开始自增)
		
- 操作
	- 创建
		```SQL
		create table  表名(
		        字段1  字段1类型 [约束]  [comment  字段1注释 ],
		        字段2  字段2类型 [约束]  [comment  字段2注释 ],
		        ......
		        字段n  字段n类型 [约束]  [comment  字段n注释 ] 
		) [ comment  表注释 ] ;
		```
		- `[]`中的内容为可选参数
		- 最后一个字段后面没有逗号
	- 查询所有表
		```mysql
		show tables;
		```
	- 查看指定的表结构
		```mysql
		desc 表名 ; 
		-- 可以查看指定表的字段、字段的类型、
		-- 是否可以为NULL、是否存在默认值等信息
		```
	- 查询指定表的建表语句
		```mysql
		show create table 表名 ;
		```
	- 添加字段
		```mysql
		alter table 表名 add 字段名 类型(长度) [comment 注释] [约束];
		```
	- 修改字段
		```mysql
		alter table 表名 modify 字段名 新数据类型(长度);
		```
	- 修改字段名、字段类型
		```mysql
		alter table 表名 change 旧字段名 新字段名 类型(长度) [comment 注释] [约束];
		```
	- 删除字段
		```mysql
		alter table 表名 drop 字段名;
		```
	- 修改表名
		```mysql
		rename table 表名 to 新表名;
		```
	- 删除表结构
		```mysql
		drop table [ if exists ] 表名;
		```
````
