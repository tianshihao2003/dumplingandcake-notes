---
mindmap: true
icon: lucide:mindmap-tree
cover: false
date: 2026-12-30
title: "17-MP(Mybatis-Plus)入门"
---

````mindmap
---
mindmap-title: "17-MP(Mybatis-Plus)入门"
---
## 介绍

### Mybatis是一款优秀的持久层框架，用来简化JDBC的开发
%%w=377%%

### MybatisPlus又是基于Mybatis实现的，它又简化了Mybatis的操作，可以做到对于MySQL的<mark style="background:#ffd43b99">单表操作</mark>不再需要写SQL语句
%%w=773%%

## MP 四大核心特性

### <mark style="background:#ffd43b99">无侵入性</mark>：仅对 MyBatis 功能增强，不修改原有源码，引入后不影响项目原有业务，适配所有 MyBatis 项目。
%%w=368 box=4%%

### <mark style="background:#ffd43b99">高效极简</mark>：单表所有增删改查、条件查询、分页、排序无需手写 SQL，一行代码完成操作。
%%w=366%%

### <mark style="background:#ffd43b99">功能丰富</mark>：内置代码生成器、自动分页、逻辑删除、主键自动填充、拦截器等企业级常用功能。
%%w=369%%

### <mark style="background:#ffd43b99">生态成熟</mark>：连续5年获评开源中国年度最佳开源项目，Github 16K+ Star，稳定性、兼容性极强。
%%w=365%%

## 快速入门

### 环境准备
- 准备一个数据库web01，并创建user表
	```SQL
	create database web01; -- 创建数据库
	use web01; -- 使用数据库

	-- 创建用户表
	create table user 
	(
	    id       bigint unsigned primary key auto_increment comment 'ID,主键',
	    username varchar(20) comment '用户名',
	    password varchar(32) comment '密码',
	    name     varchar(10) comment '姓名',
	    age      tinyint unsigned comment '年龄'
	) comment '用户表';

	-- 插入数据
	insert into user(id, username, password, name, age)
	values (1, 'daqiao', '123456', '大乔', 22),
	       (2, 'xiaoqiao', '123456', '小乔', 18),
	       (3, 'diaochan', '123456', '貂蝉', 24),
	       (4, 'lvbu', '123456', '吕布', 28),
	       (5, 'zhaoyun', '12345678', '赵云', 27);
	```

### 创建maven项目

### 创建启动类

```Java
package com.itheima;

import org.springframework.boot.SpringApplication;
import org.springframework.boot.autoconfigure.SpringBootApplication;

@SpringBootApplication
public class MpApplication {
    public static void main(String[] args) {
        SpringApplication.run(MpApplication.class, args);
    }
}
```

### 配置pom.xml

```XML
<!--继承springboot的项目-->
&lt;parent>
    &lt;groupId>org.springframework.boot&lt;/groupId>
    &lt;artifactId>spring-boot-starter-parent&lt;/artifactId>
    &lt;version>3.4.8&lt;/version>
&lt;/parent>


&lt;dependencies>
    <!--
       引用web开发的起步依赖
       起步依赖： 这种类型的一般都是整合性依赖用的
   -->
    &lt;dependency>
        &lt;groupId>org.springframework.boot&lt;/groupId>
        &lt;artifactId>spring-boot-starter-web&lt;/artifactId>
    &lt;/dependency>
    &lt;dependency>
        &lt;groupId>org.projectlombok&lt;/groupId>
        &lt;artifactId>lombok&lt;/artifactId>
        &lt;version>1.18.38&lt;/version>
    &lt;/dependency>
&lt;/dependencies>
```

- 继承springboot的项目
- 引用web开发的起步依赖
- 引用lombok依赖

### 添加配置文件
- 在resources下添加配置文件application.yml %%w=318%%
	```YAML
	#配置数据库连接信息
	spring:
	  datasource:
	    driver-class-name: com.mysql.cj.jdbc.Driver # 数据库驱动,固定写法
	    url: jdbc:mysql://localhost:3306/web01 # MySQL连接, 格式为 jdbc:mysql://数据库服务地址:数据库端口号/数据库名称
	    username: root  # 数据库账户名
	    password: root  # 数据库密码,记得修改成自己的密码 

	# 配置MyBatis-Plus
	mybatis-plus:
	  configuration:
	    log-impl: org.apache.ibatis.logging.stdout.StdOutImpl
	```
	- 配置数据库连接信息
	- 配置MyBatis-Plus

### 创建实体类User
- <span style="color:#e03e3e">entity</span>下创建实体类User
	- MybatisPlus的要求
		```Java
		package com.itheima.entity;


		import com.baomidou.mybatisplus.annotation.TableName;
		import lombok.AllArgsConstructor;
		import lombok.Data;
		import lombok.NoArgsConstructor;

		//TableName("user") 指定与该类映射的数据库表
		@TableName("user")
		@Data
		@NoArgsConstructor
		@AllArgsConstructor
		public class User {

		    private Long id;
		    private String username;
		    private String password;
		    private String name;
		    private Integer age;

		}
		```
		- 实体类必须指定对应的数据表的名字
		- Lombok 简化 getter/setter 代码
		- 注解
			- @TableName("表名")
			- @Data
			- @NoArgsConstructor
			- @AllArgsConstructor

### 创建持久层接口
- <span style="color:#e03e3e">mapper</span>下创建实体类接口UserMapper
	```Java
	package com.itheima.mapper;

	import com.baomidou.mybatisplus.core.mapper.BaseMapper;
	import com.itheima.entity.User;
	import org.apache.ibatis.annotations.Mapper;

	@Mapper //次注解标注的接口, 框架会自动生成接口的实现类对象，并给交Spring的IOC容器管理
	public interface UserMapper extends BaseMapper&lt;User> {
	}
	```
	- 此接口必须继承BaseMapper<实体类>
	- 必须添加@Mapper注解
	- 不用写实现类

### 测试
- 在test目录下创建测试类
	- @SpringBootTest
		- 标记<mark style="background:#ffd43b99">当前类</mark>为 单元测试类
	- @Test
		- 用来声明<mark style="background:#ffd43b99">当前方法</mark>是一个测试方法，可以单独启动 %%w=333%%

## 代码拆解

### UserMapper
- 数据访问层对象
	- 用来根据条件操作数据库

### Wrapper
- 条件构造对象
	- 存储操作数据库使用的条件

### userMapper.selectList(Wrapper);
- 运行条件获取到列表对象结果
````
