---
mindmap: true
icon: lucide:mindmap-tree
cover: false
date: 2026-12-29
title: "16-SpringBoot"
---

````mindmap
---
mindmap-title: "16-SpringBoot"
---
## 标准的 Web 项目采用三层架构拆分

### 前端程序

### 后端程序

### 数据库

## 创建SpringBoot启动类

### 在根包 com.itheima 下创建启动类StartApp
%%w=311%%

```Java
package com.itheima;


import org.springframework.boot.SpringApplication;
import org.springframework.boot.autoconfigure.SpringBootApplication;

//固定注解: SpringBoot启动类上固定注解：标注当前类为启动类
@SpringBootApplication
public class StartApp {
    public static void main(String[] args) {
        //启动SpringBoot应用
        SpringApplication.run(StartApp.class, args);
    }
}
```

### 核心规范
- 启动类必须放在<mark style="background:#ffd43b99">项目根包下</mark>，否则会导致包扫描失效，项目无法加载 Controller、Service 等组件。 %%w=339%%

## 项目入门

### Controller
- 请求接收与响应的核心层
- 路径映射
	- @GetMapping：仅接收 GET 请求（查询类接口专用）； %%w=372%%
	- @PostMapping：仅接收 POST 请求（新增数据接口专用）； %%w=394%%
	- @PutMapping：仅接收 PUT 请求（修改数据接口专用）； %%w=386%%
	- @DeleteMapping：仅接收 DELETE 请求（删除数据接口专用）； %%w=423%%
	- @RequestMapping：通用映射，可接收所有请求方式，开发中不推荐滥用，不利于接口规范管理。 %%w=639%%

### 细节
- 依赖版本锁定
	- 父工程中使用 dependencyManagement 进行了版本锁定 %%w=405%%
		![](https://img.tsh520.cn/file/notes/learning/kveraYVk.webp)
- 内置Tomcat
	- SpringBoot 已内置 Tomcat 容器。
	- spring-boot-starter-web 自动整合嵌入式 Tomcat，默认端口 8080 %%w=441%%
- 配置文件
	- resources
		- application.properties（传统键值对格式）
		- application.yml（阶梯式层级格式）
		- application.yaml（阶梯式层级格式）
	- YAML 配置强制规范
		- 层级关系使用空格缩进，否则项目启动报错；
		- 键值分隔必须严格遵循 冒号+空格（:  ）格式，缺一不可； %%w=381%%
		- 上下级层级缩进统一，保持格式规整。
	- 三者优先级
		- application.properties > application.yml > application.yaml %%w=417%%
		- 大部分开发中使用的都是application.yml文件 %%w=324%%

### 三层架构
- ![](https://img.tsh520.cn/file/notes/learning/JvX8OLG4.webp)
- 控制层-->业务逻辑层-->数据访问层

### IOC&DI
- 介绍
	- 提供一个容器，容器中存储一些对象(例：Service层对象)，Controller程序需要service的时候直接从容器中获取Service层对象即可 %%w=833%%
	- <mark style="background:#ffd43b99">控制反转，简称IOC</mark>。就是把对象的创建交给 SpringBoot，由SpringBoot自主创建对象，存储到容器中。 %%w=674%%
		- 这个容器称为IOC容器
			- @Component
	- <mark style="background:#ffd43b99">依赖注入，简称DI</mark>。当一个Spring的对象需要其他对象时，直接从SpringBoot容器中查找注入即可   Spring容器中的对象一般称为Bean对象 %%w=878%%
		- @Autowired
- IOC和DI的实现
	- 删除controller中创建service对象的代码，删除service中创建dao对象的代码 %%w=501%%
	- 使用Spring提供的@Component注解将service、dao、controller的对象放入容器 %%w=529%%
	- 在controller中使用Spring的@Autowired注解注入service对象，在service中使用Spring注解注入dao对象 %%w=672%%
	- 细节
		- controller实现类上已经有@RestController注解了，它也可以实现同样的@Component 注解效果，无需替换 %%w=696%%
- 扩展
	- IOC 扩展
		- 注解补充
			|                 |                 |                                 |
			| --------------- | --------------- | ------------------------------- |
			| 注解              | 说明              | 位置                              |
			| @Component      | 声明bean的基础注解     | 不属于以下三类时，用此注解                   |
			| @RestController | @Component的衍生注解 | 标注在控制层类上（注意：此注解不能被@Component替换） |
			| @Service        | @Component的衍生注解 | 标注在业务层类上                        |
			| @Repository     | @Component的衍生注解 | 标注在数据访问层类上                      |
		- 可以使用 @Service 注解声明Service层的bean，使用 @Repository 注解声明Dao层的bean。 %%w=610%%
		- 细节
			- 声明bean的时候，可以通过注解的value属性<mark style="background:#ffd43b99">指定bean的名字</mark>，如果没有指定，默认为类名首字母小写，例如：@Service(value = "userService1") %%w=491%%
			- 使用以上四个注解都可以声明bean，但是在springboot集成web开发中，声明<mark style="background:#ffd43b99">控制器</mark>bean<mark style="background:#ffd43b99">只能用@RestController</mark> %%w=485%%
		- 组件扫描
			- 前面声明bean的四大注解，要想生效，还需要被组件扫描注解 @ComponentScan 扫描
			- 前面声明bean的四大注解，要想生效，还需要被组件扫描注解 @ComponentScan 扫描，该注解虽然没有显式配置，但是实际上已经包含在了启动类声明注解 @SpringBootApplication 中，默认扫描的范围是<mark style="background:#ffd43b99">启动类所在包及其子包</mark> %%w=610%%
	- DI 扩展
		- Autowired翻译过来叫：自动装配
			- （去IOC容器中找某个类型的对象，然后完成注入操作） %%w=367%%
			- 在IOC容器中，相同类型的bean对象存在多个，会报错 %%w=364%%
			- 解决方案
				- @Primary
					- 此实现类优先被Spring选择
						- 放在类上
				- @Qualifier
					- 配合@Autowired注解, 表示按照bean的id从Spring容器中获取对象 %%w=438%%
						- 放在属性上
				- @Resource（不推荐）
					- 表示按照bean的名称进行注入，通过name属性指定要注入的bean的名称。 %%w=499%%
````
