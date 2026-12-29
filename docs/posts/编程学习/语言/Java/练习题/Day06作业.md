---
title: "Day06作业"
date: 2026-12-29
cover: false
---
## 一、单选题（18 道）

### 1. SpringBoot 核心优势是（B）

- A. 必须手动配置 Tomcat 服务器
- B. 大量简化配置，快速搭建企业项目，聚焦业务
- C. 只能操作 txt 文件，不能操作数据库
- D. 运行时依赖外部 Tomcat 安装包

<!-- study-loop:grade q=Q01 attempt=1 date=2026-12-29 grade=通过 score=1/1 -->
> [!success] 批改：Q01 ｜ 通过 ｜ 1/1
> 选 B 正确。SpringBoot 的核心优势是「大量简化配置，快速搭建企业项目，聚焦业务」：内嵌 Tomcat、自动配置、starter 依赖都省掉了。A 反了（不用手动配 Tomcat），C、D 也不符合实际。
> **依据**：[[16-SpringBoot]]「项目入门」
<!-- /study-loop:grade -->

### 2. MybatisPlus 在开发中的作用是（C）【还没讲】

- A. 页面样式渲染
- B. 接收浏览器请求
- C. Java 程序操作数据库，实现增删改查
- D. 存储静态 HTML 页面

<!-- study-loop:grade q=Q02 attempt=1 date=2026-12-29 grade=通过 score=1/1 -->
> [!success] 批改：Q02 ｜ 通过 ｜ 1/1
> 选 C 正确。MyBatis-Plus 是持久层（Dao 层）框架，作用是让 Java 程序操作数据库、做增删改查。你标了「还没讲」——结论对，这个点进掌握度表标「待巩固」，不算错题。
> **依据**：MyBatis-Plus 官方文档（https://baomidou.com/）；[[16-SpringBoot]]「三层架构」
<!-- /study-loop:grade -->

### 3. SpringBoot 项目启动类必备注解是（C）

- A. @RestController
- B. @Component
- C. @SpringBootApplication
- D. @Service

<!-- study-loop:grade q=Q03 attempt=1 date=2026-12-29 grade=通过 score=1/1 -->
> [!success] 批改：Q03 ｜ 通过 ｜ 1/1
> 选 C 正确。`@SpringBootApplication` 是启动类上的固定注解，标注当前类为启动类，并隐含组件扫描（默认扫描启动类所在包及其子包）。`@RestController`、`@Component`、`@Service` 都是声明 Bean 的注解，不是启动类必备的。
> **依据**：[[16-SpringBoot]]「创建SpringBoot启动类」
<!-- /study-loop:grade -->

### 4. 标识类为请求处理 Controller，返回 JSON 数据的注解是（B）

- A. @Service
- B. @RestController
- C. @Repository
- D. @Component

> 特别补充： @RestController 该注解修饰类，返回数据给前端时，响应结果为json格式

<!-- study-loop:grade q=Q04 attempt=1 date=2026-12-29 grade=通过 score=1/1 -->
> [!success] 批改：Q04 ｜ 通过 ｜ 1/1
> 选 B 正确。`@RestController` 标注控制层类，返回给前端的数据会自动转成 JSON 格式（你自己补的「特别补充」也写对了）。`@Service`、`@Repository` 管业务层和数据访问层，`@Component` 是不属于这三类时用的基础注解。
> **依据**：[[16-SpringBoot]]「IOC 扩展 › 注解补充」
<!-- /study-loop:grade -->

### 5. 只接收GET请求的映射注解是（B）

- A. @PostMapping
- B. @GetMapping
- C. @RequestMapping
- D. @DeleteMapping

<!-- study-loop:grade q=Q05 attempt=1 date=2026-12-29 grade=通过 score=1/1 -->
> [!success] 批改：Q05 ｜ 通过 ｜ 1/1
> 选 B 正确。`@GetMapping` 只接收 GET 请求（查询类接口专用）；`@PostMapping` 接 POST，`@DeleteMapping` 接 DELETE，`@RequestMapping` 是通用映射。
> **依据**：[[16-SpringBoot]]「项目入门 › Controller」
<!-- /study-loop:grade -->

### 6. 能接收所有类型 HTTP 请求的通用请求注解是（C）

- A. @GetMapping
- B. @PutMapping
- C. @RequestMapping
- D. @DeleteMapping

<!-- study-loop:grade q=Q06 attempt=1 date=2026-12-29 grade=通过 score=1/1 -->
> [!success] 批改：Q06 ｜ 通过 ｜ 1/1
> 选 C 正确。`@RequestMapping` 是通用映射，可以接收所有请求方式；`@GetMapping`、`@PutMapping`、`@DeleteMapping` 都只对应一种请求方式。
> **依据**：[[16-SpringBoot]]「项目入门 › Controller」
<!-- /study-loop:grade -->

### 7. SpringBoot 内置 Web 服务器是（B）

- A. Nginx
- B. Tomcat
- C. Jetty
- D. Undertow

<!-- study-loop:grade q=Q07 attempt=1 date=2026-12-29 grade=通过 score=1/1 -->
> [!success] 批改：Q07 ｜ 通过 ｜ 1/1
> 选 B 正确。SpringBoot 内置 Tomcat 容器（`spring-boot-starter-web` 自动整合嵌入式 Tomcat），所以不用单独部署 Tomcat 也能直接跑。
> **依据**：[[16-SpringBoot]]「细节 › 内置Tomcat」
<!-- /study-loop:grade -->

### 8. SpringBoot 默认启动端口号为（B）

- A. 80
- B. 8080
- C. 8081
- D. 3306

<!-- study-loop:grade q=Q08 attempt=1 date=2026-12-29 grade=通过 score=1/1 -->
> [!success] 批改：Q08 ｜ 通过 ｜ 1/1
> 选 B 正确。SpringBoot 内置 Tomcat 的默认端口是 8080（80 是 HTTP 默认端口，3306 是 MySQL 的端口）。
> **依据**：[[16-SpringBoot]]「细节 › 内置Tomcat」
<!-- /study-loop:grade -->

### 9. 修改 Tomcat 启动端口的配置文件是（C）

- A. emp.txt
- B. emp.html
- C. application.yaml
- D. pom.xml

<!-- study-loop:grade q=Q09 attempt=1 date=2026-12-29 grade=通过 score=1/1 -->
> [!success] 批改：Q09 ｜ 通过 ｜ 1/1
> 选 C 正确。改端口是在 SpringBoot 的配置文件里写（`application.yaml` / `application.yml` / `application.properties`，如 `server.port=8081`）；`pom.xml` 是 Maven 的依赖配置文件，`emp.txt`、`emp.html` 是数据/页面文件。
> **依据**：[[16-SpringBoot]]「细节 › 配置文件」
<!-- /study-loop:grade -->

### 10. SpringBoot 存放静态 html 页面的固定目录是（B）

- A. resources
- B. resources/static
- C. com.itheima.entity
- D. com.itheima.controller

> 特别补充：resources目录中存放配置文件，如果需要存放前端文件或者图片等其他文件，需要再resources下创建一个static文件来存放（分类）

<!-- study-loop:grade q=Q10 attempt=1 date=2026-12-29 grade=通过 score=1/1 -->
> [!success] 批改：Q10 ｜ 通过 ｜ 1/1
> 选 B 正确。静态 html 页面放在 `resources/static` 下（直接访问 `http://localhost:8080/dept.html`）；`resources` 根下放的是配置文件，`controller` 是 Java 代码，不是静态资源目录。你的「特别补充」也对。
> **依据**：[[16-SpringBoot]]「细节 › 配置文件」
<!-- /study-loop:grade -->

### 11. 存放 emp.txt 数据文件、配置文件的目录是（A）

- A. resources
- B. resources/static
- C. controller
- D. service

<!-- study-loop:grade q=Q11 attempt=1 date=2026-12-29 grade=通过 score=1/1 -->
> [!success] 批改：Q11 ｜ 通过 ｜ 1/1
> 选 A 正确。`resources` 下放配置文件（`application.yml` 等）和 `emp.txt` 这类数据文件；`resources/static` 是专门放前端页面、图片的静态资源目录；`controller`、`service` 是 Java 包。
> **依据**：[[16-SpringBoot]]「细节 › 配置文件」
<!-- /study-loop:grade -->

### 12. 三层架构中负责接收前端请求、返回数据的层是（C）

- A. Dao 层
- B. Service 层
- C. Controller 层
- D. Entity 实体层

<!-- study-loop:grade q=Q12 attempt=1 date=2026-12-29 grade=通过 score=1/1 -->
> [!success] 批改：Q12 ｜ 通过 ｜ 1/1
> 选 C 正确。Controller 层负责接收前端请求并返回数据（请求接收与响应的核心层）；Dao 管数据库，Service 管业务逻辑，Entity 只是实体类。
> **依据**：[[16-SpringBoot]]「项目入门 › Controller」「三层架构」
<!-- /study-loop:grade -->

### 13. 三层架构中处理业务逻辑的层是（B）

- A. Controller
- B. Service
- C. Dao
- D. Entity

<!-- study-loop:grade q=Q13 attempt=1 date=2026-12-29 grade=通过 score=1/1 -->
> [!success] 批改：Q13 ｜ 通过 ｜ 1/1
> 选 B 正确。Service 层是业务逻辑层，负责处理业务逻辑（Controller 调 Service，Service 调 Dao）。
> **依据**：[[16-SpringBoot]]「三层架构」
<!-- /study-loop:grade -->

### 14. 三层架构中负责 操作数据库的数据访问层是（C）

- A. Controller
- B. Service
- C. Dao
- D. Entity

<!-- study-loop:grade q=Q14 attempt=1 date=2026-12-29 grade=通过 score=1/1 -->
> [!success] 批改：Q14 ｜ 通过 ｜ 1/1
> 选 C 正确。Dao 层是数据访问层，负责操作数据库的逻辑代码。
> **依据**：[[16-SpringBoot]]「三层架构」
<!-- /study-loop:grade -->

### 15. IOC 控制反转的核心含义是（B）

- A. 程序员手动 new 创建对象
- B. 对象创建控制权交给 SpringIOC 容器管理
- C. 直接在 Controller 读取文件数据
- D. 所有注解都能注入对象

<!-- study-loop:grade q=Q15 attempt=1 date=2026-12-29 grade=通过 score=1/1 -->
> [!success] 批改：Q15 ｜ 通过 ｜ 1/1
> 选 B 正确。IOC（控制反转）的核心就是「把对象的创建权交给 Spring IOC 容器管理」：由 SpringBoot 自主创建对象并存进容器，Controller 需要 Service 时直接从容器里拿。
> **依据**：[[16-SpringBoot]]「IOC&DI › 介绍」
<!-- /study-loop:grade -->

### 16. 实现依赖注入、自动装配 Bean 对象的注解是（A）

- A. @Component
- B. @Autowired
- C. @RestController
- D. @Service

<!-- study-loop:grade q=Q16 attempt=1 date=2026-12-29 grade=未通过 score=0/1 -->
> [!failure] 批改：Q16 ｜ 未通过 ｜ 0/1
> 你选了 A `@Component`，正确答案是 **B `@Autowired`**。`@Component` 是「控制反转」那一类注解——负责把对象交给容器创建；而「依赖注入、自动装配」是 `@Autowired`：去 IOC 容器里找某个类型的对象并注入进来。C、D 是 `@RestController` / `@Service`，都只负责声明 Bean。
> **一句话区分**：`@Component` 管「对象怎么进容器」（IOC），`@Autowired` 管「从容器里把对象拿过来」（DI）。
> **错因分类**：概念混淆
> **依据**：[[16-SpringBoot]]「IOC&DI › 介绍」「DI 扩展」
> **下一步**：把 IOC 和 DI 各配一个注解再记一遍，重做这题。
<!-- /study-loop:grade -->

### 17. 专门标注 Dao 数据访问层实现类的注解是（B）

- A. @Service
- B. @Repository
- C. @RestController
- D. @Component

<!-- study-loop:grade q=Q17 attempt=1 date=2026-12-29 grade=通过 score=1/1 -->
> [!success] 批改：Q17 ｜ 通过 ｜ 1/1
> 选 B 正确。`@Repository` 是 `@Component` 的衍生注解，专门标注在数据访问层（Dao）实现类上；`@Service` 标业务层，`@RestController` 标控制层。
> **依据**：[[16-SpringBoot]]「IOC 扩展 › 注解补充」
<!-- /study-loop:grade -->

### 18. 当容器中存在多个同类型 Bean，配合 @Autowired 按名称注入的注解是（B）

- A. @Primary
- B. @Qualifier
- C. @Resource
- D. @Repository

<!-- study-loop:grade q=Q18 attempt=1 date=2026-12-29 grade=通过 score=1/1 -->
> [!success] 批改：Q18 ｜ 通过 ｜ 1/1
> 选 B 正确。`@Qualifier` 配合 `@Autowired`，表示按 bean 的 id（名称）从容器中获取对象；`@Primary` 是另一种方案——标注的实现类优先被 Spring 选中；`@Resource` 是按名称注入的注解但不推荐。
> **依据**：[[16-SpringBoot]]「DI 扩展 › 解决方案」
<!-- /study-loop:grade -->

## 二、简答题（6 道）

### 1. @GetMapping、@PostMapping、@RequestMapping 三者区别是什么

答：
@GetMapping：仅接收GET请求，查询类借口专用
@PostMapping：仅接受POST请求，新增数据借口专用
@RequestMaping：通用映射，可接受所有请求方式，开发中不推荐滥用

<!-- study-loop:grade q=Q19 attempt=1 date=2026-12-29 grade=B score=5/8 -->
> [!warning] 批改：Q19 ｜ B 合格 ｜ 5/8
> | 维度 | 得分 | 依据 |
> |---|---|---|
> | 问题理解 | 2/2 | 三条各对应 GET / POST / 所有请求方式，三者区别抓准了 |
> | 思路与步骤 | 2/3 | 逐条对；缺 @PutMapping / @DeleteMapping 这一组，也没说明 @RequestMapping 可以加 `method` 限定请求方式；拼写 `@RequestMaping` 少了 t，应为 `@RequestMapping`，「借口」应为「接口」 |
> | 方法选择与理由 | 1/2 | 说了「开发中不推荐滥用」，但没给理由（不利于接口规范管理） |
> | 边界与验证 | 0/1 | 未覆盖：没有写路径/方法示例 |
> **亮点**：三者的定位一句话说清，还主动补了「不推荐滥用」的态度。
> **缺口**：拼写 + 为什么不用 @RequestMapping。
> **最小修正**：改对拼写，补一句「开发中按语义选 @GetMapping / @PostMapping / @PutMapping / @DeleteMapping；@RequestMapping 通用，不利于接口规范管理」+ 一个例子 `@GetMapping("/depts")`。
> **错因分类**：语法API、表达不清
> **依据**：[[16-SpringBoot]]「项目入门 › Controller」
> **下一步**：把拼写改掉，按最小修正补一句理由和例子。
<!-- /study-loop:grade -->

### 2. SpringBoot 中 resources、resources/static 两个目录分别存放什么文件？

答：
resources：存放项目配置文件
resources/static： 存放前端页面，图片，下载的文件等 【还没用到，先了解】

<!-- study-loop:grade q=Q20 attempt=1 date=2026-12-29 grade=B score=5/8 -->
> [!warning] 批改：Q20 ｜ B 合格 ｜ 5/8
> | 维度 | 得分 | 依据 |
> |---|---|---|
> | 问题理解 | 2/2 | 两个目录放什么都说对了：resources 放配置文件，resources/static 放前端页面、图片、下载文件 |
> | 思路与步骤 | 2/3 | 方向对；可补具体文件：resources 下是 `application.yml` / `application.properties`，还有 `dept.txt` 这类数据文件；static 下是 `dept.html`、`log.html` 和 js |
> | 方法选择与理由 | 1/2 | 没提为什么这么分（配置和静态资源分开）以及静态页面怎么访问到 |
> | 边界与验证 | 0/1 | 未覆盖：没写访问路径例子 |
> **亮点**：「【还没用到，先了解】」的备注说明你清楚这部分还没实操，心态对。
> **最小修正**：补一句「resources 放 application.yml 和 dept.txt；resources/static 放 dept.html，浏览器访问 `http://localhost:8080/dept.html` 就能打开」。
> **错因分类**：表达不清
> **依据**：[[16-SpringBoot]]「细节 › 配置文件」
> **下一步**：对照项目里的 `src/main/resources` 目录看一眼，把三个文件归一下类。
<!-- /study-loop:grade -->

### 3. 简述三层架构 Controller、Service、Dao 三层各自职责与完整执行流程

答：
Controller：请求接收与响应的核心层，主要写接收前端请求的接口
Service：业务逻辑层，主要负责业务逻辑的编写
Dao：数据访问层,主要负责编写操作数据库的逻辑代码。

<!-- study-loop:grade q=Q21 attempt=1 date=2026-12-29 grade=C score=4/8 -->
> [!warning] 批改：Q21 ｜ C 待补 ｜ 4/8
> | 维度 | 得分 | 依据 |
> |---|---|---|
> | 问题理解 | 1/2 | 三层的职责都对，但题目问的是「职责与**完整执行流程**」——执行流程没答 |
> | 思路与步骤 | 2/3 | 三层各一句，定位准确（请求接收与响应的核心层 / 业务逻辑层 / 数据访问层）；缺调用链 |
> | 方法选择与理由 | 1/2 | 职责描述对，但没说明谁调谁 |
> | 边界与验证 | 0/1 | 未覆盖：没有流程示例 |
> **亮点**：Controller 写出「请求接收与响应的核心层」，比只说「控制层」准确。
> **缺口**：**完整执行流程**——前端请求进来后，Controller → Service → Dao → 数据库/文件 → 逐层返回 → Controller 响应前端，这条链没写。
> **最小修正**：补一句流程：前端请求 → Controller（接收、调 Service）→ Service（处理业务逻辑、调 Dao）→ Dao（读数据库 / 文件）→ 结果逐层返回 → Controller 返回响应给前端。
> **错因分类**：审题遗漏
> **依据**：[[16-SpringBoot]]「三层架构」
> **下一步**：把「三层职责 + 调用流程」各讲一遍，尤其把流程补上。
<!-- /study-loop:grade -->

### 4. 直接 new 对象存在什么耦合问题？IOC 控制反转如何解决该问题？
答：
直接new对象的话，被new的对象如果做了修改，创建对象的代码也要做修改。
IOC是通过@Component注解把对象的创建交给SpringBoot，由SpringBoot自主常见对象，存储到容器中。

<!-- study-loop:grade q=Q22 attempt=1 date=2026-12-29 grade=B score=5/8 -->
> [!warning] 批改：Q22 ｜ B 合格 ｜ 5/8
> | 维度 | 得分 | 依据 |
> |---|---|---|
> | 问题理解 | 2/2 | 两问都答了：直接 new 的耦合问题（被 new 的对象一改，创建它的代码也要改）、IOC 把创建交给 SpringBoot 存进容器 |
> | 思路与步骤 | 2/3 | 因果方向对；没写「依赖注入」那一半——容器里的对象怎么拿到手（`@Autowired`）；「常见对象」应为「创建对象」 |
> | 方法选择与理由 | 1/2 | 没对比：`new` 在 Controller、Service、Dao 之间形成硬编码依赖；用了 IOC 后，换实现只改容器里的声明，调用方不动 |
> | 边界与验证 | 0/1 | 未覆盖：没有例子 |
> **亮点**：把耦合问题一句话讲清了——「被 new 的对象如果做了修改，创建对象的代码也要做修改」。
> **缺口**：只讲了 IOC 的「交出去」，没讲 DI 的「拿进来」（`@Autowired`）；`@Component` 准确说是「把对象声明给容器」的注解之一（还有 `@Service`、`@Repository`、`@RestController`）。
> **最小修正**：补一句「需要时用 `@Autowired` 从容器注入；换实现只改容器里的声明，调用方不用动」；把「常见对象」改成「创建对象」。
> **错因分类**：表达不清
> **依据**：[[16-SpringBoot]]「IOC&DI › 介绍」
> **下一步**：把「IOC 交出去 + DI 拿进来」连成一句话再讲一遍。
<!-- /study-loop:grade -->

### 5. @Component、@RestController、@Service、@Repository 四个注解关系与使用场景分别是什么？
答：
@component：是用来控制反转的，可用在控制层、业务层、数据访问层中。
@RestController：是用来标注在控制层的类上的，不能被@Component替代。
@Service：是标注在业务类上的，和@Compontent标注实现的效果一样，并且能达到规范代码的作用。
@Repository：是标注在数据访问层类上的，和@Compontent标注实现的效果一样，并且能达到规范代码的作用。

<!-- study-loop:grade q=Q23 attempt=1 date=2026-12-29 grade=B score=5/8 -->
> [!warning] 批改：Q23 ｜ B 合格 ｜ 5/8
> | 维度 | 得分 | 依据 |
> |---|---|---|
> | 问题理解 | 2/2 | 四个注解的用法场景都覆盖了；`@RestController` 不能被 `@Component` 替代这点也答对了 |
> | 思路与步骤 | 2/3 | 逐条写清；缺关键关系——`@RestController`、`@Service`、`@Repository` 都是 `@Component` 的**衍生注解**（不是「和它效果一样」的并列关系）；`@Component` 的场景说成「可用在控制层、业务层、数据访问层」不对，它是「不属于这三类时」用的通用注解，控制层声明 Bean 只能用 `@RestController` |
> | 方法选择与理由 | 1/2 | 没说「为什么用衍生注解」（按层语义命名，读代码一眼看出角色） |
> | 边界与验证 | 0/1 | 未覆盖：没有例子 |
> **亮点**：「@RestController 不能被 @Component 替代」这个最关键的例外记住了。
> **最小修正**：把「@Component 可以用在控制层」改成「@Component 是不属于控制层/业务层/数据访问层时的通用声明注解；RestController、Service、Repository 都是它的衍生注解，分别标在对应层」；`@Compontent` 拼写应为 `@Component`。
> **错因分类**：概念混淆、表达不清
> **依据**：[[16-SpringBoot]]「IOC 扩展 › 注解补充」
> **下一步**：画一张「@Component → 三个衍生注解」的关系图，标上各自的位置。
<!-- /study-loop:grade -->

### 6. IOC 容器存在多个同类型 Bean 时，提供两种解决注入冲突的方案并简单说明用法
答：
使用@Primary注解标注的实现类优先在IOC容器中被Spring选择。
使用@Qualifier配合@Autowired注解，表示按照bean的id从Spring容器中获取对象。

<!-- study-loop:grade q=Q24 attempt=1 date=2026-12-29 grade=B score=6/8 -->
> [!warning] 批改：Q24 ｜ B 合格 ｜ 6/8
> | 维度 | 得分 | 依据 |
> |---|---|---|
> | 问题理解 | 2/2 | 两种方案都对：`@Primary` 标在实现类上优先被 Spring 选中；`@Qualifier` 配合 `@Autowired` 按 bean 的 id 获取对象 |
> | 思路与步骤 | 3/3 | 两条方案各一句话，用法（放哪、怎么配）说清楚了 |
> | 方法选择与理由 | 1/2 | 没补上「为什么会有冲突」（`@Autowired` 按类型找，同类型多个就报错）以及「另一种：@Resource 按名称注入，不推荐」 |
> | 边界与验证 | 0/1 | 未覆盖：没有例子（如 `@Qualifier("userService1")`） |
> **亮点**：两条方案与「注解放哪」都准确：`@Primary` 在实现类上、`@Qualifier` 配合 `@Autowired` 用。
> **缺口**：少了冲突的起因和 `@Qualifier` 的参数形式。
> **最小修正**：开头补一句「@Autowired 按类型注入，同类型 Bean 有多个时会报错」，并给 `@Qualifier("userService1")` 一个例子。
> **错因分类**：表达不清
> **依据**：[[16-SpringBoot]]「DI 扩展 › 解决方案」
> **下一步**：这题已合格，进入下一题。
<!-- /study-loop:grade -->

## 三、编程题 【拓展学习-可选】

### 1. 将下面提供的项目中 `DeptController` 代码进行拆分为三层架构 controller、service、dao，并基于IOC & DI进行解耦

**基础工程：**
E:\HmProject\java-project\springboot-ioc-homework
**说明:**
案例的基础结构已经有了，也提供了DeptController，并在DeptController中完成了基本的数据查询
启动起来访问，请求路径： http://localhost:8080/dept.html 访问部门管理
![](https://img.tsh520.cn/file/notes/learning/LFym9IoC.webp)

**需求：**

- 按照三层架构（controller、service、dao）进行拆分 ，并完成层与层之间的解耦 , 每一层职责明确
- 拆分完成之后，启动服务，能够正常访问 部门管理 页面即可。

**要求：包名、接口名、类名 的命名**一定一定一定要规范 （不规范书写，后果很严重呦）。
**注意：不需要管具体的代码意思，或可借助AI翻译代码意思，本作业的目的是改造为三层开发**

<!-- study-loop:grade q=Q25 attempt=1 date=2026-12-29 grade=通过 score=4/4 -->
> [!success] 批改：Q25 ｜ 通过 ｜ 4/4
> | 维度 | 得分 | 依据 |
> |---|---|---|
> | 可运行 | 1/1 | 工程 10:27:38 重新编译（`target/classes` 下 `DeptController`、`DeptServiceImpl`、`DeptDaoImpl` 均为新字节码），应用启动后 `GET /depts` 返回 200 |
> | 验收标准 | 2/2 | 三层齐备且解耦：`DeptController`（`@RestController`）只注入 `DeptService`、`DeptServiceImpl`（`@Service`）注入 `DeptDao`、`DeptDaoImpl`（`@Repository`）读 `dept.txt` 组装 `List<Dept>`；全工程没有 `new DeptServiceImpl()` / `new DeptDaoImpl()`，靠 `@Autowired` 注入；接口拆了 `DeptService` / `DeptDao`，命名见名知意 |
> | 输出证据 | 1/1 | 本机代跑：`curl http://localhost:8080/depts` 返回 200 且 5 条部门数据（教研部→行政部，与 `dept.txt` 5 行一致）；`/dept.html` 返回 200（1903 字节） |
> **亮点**：拆得干净——Controller 只剩路由与返回，业务与数据访问各归各层；`Dept` 用了 Lombok 的 `@Data`、`@NoArgsConstructor`、`@AllArgsConstructor`，属性对应 `dept.txt` 三列。
> **备注（不计分）**：① 包名 `service.Impl` / `dao.Impl` 大写开头，Java 包名规范是全小写 `impl`；② `DeptController` 里残留了 `ResourceUtils`、`File`、`Files`、`LocalDateTime` 等用不到的 import，可以删掉；③ 只保留接口 + 实现类两层的接口设计很好。
> **错因分类**：无
> **依据**：[[16-SpringBoot]]「三层架构」「IOC&DI」
> **下一步**：进入下一题。
<!-- /study-loop:grade -->

### 2. 将提供的项目中 LogController 代码进行拆分为三层架构 controller、service、dao，并基于IOC & DI进行解耦

**说明:**

- 案例的基础结构已经有了，也提供了LogController，并在LogController中完成了基本的数据查询
- 启动起来访问nginx，请求路径：http://localhost:8080/log.html，访问日志信息

![](https://img.tsh520.cn/file/notes/learning/rWAVEiaS.webp)

**需求：**

- 按照三层架构（controller、service、dao）进行拆分 ，并完成层与层之间的解耦 , 每一层职责明确
- 拆分完成之后，启动服务，能够正常访问 日志信息 页面即可

**要求：**包名、接口名、类名 的命名**一定一定一定要规范** （不规范书写，后果很严重呦）
**注意：不需要管具体的代码意思，或可借助AI翻译代码意思，本作业的目的是改造为三层开发及解耦**

<!-- study-loop:grade q=Q26 attempt=1 date=2026-12-29 grade=通过 score=4/4 -->
> [!success] 批改：Q26 ｜ 通过 ｜ 4/4
> | 维度 | 得分 | 依据 |
> |---|---|---|
> | 可运行 | 1/1 | 同上，工程重新编译后 `GET /logs` 返回 200 |
> | 验收标准 | 2/2 | `LogController`（`@RestController`）注入 `LogService`、`LogServiceImpl`（`@Service`）注入 `LogDao`、`LogDaoImpl`（`@Repository`）读 `log.txt` 组装 `List<Log>`；同样没有手 `new` 任何实现类，全部 `@Autowired` 注入；类名、方法名与 Dept 那套命名一致 |
> | 输出证据 | 1/1 | 本机代跑：`curl http://localhost:8080/logs` 返回 200 且 10 条日志（第一条「林冲 / 2023-11-30 00:00:05 / DeptController / delete / 18 / [10] / {code:1}」，与 `log.txt` 10 行一致）；`/log.html` 返回 200（2376 字节） |
> **亮点**：两题结构完全对称，Dept 那套模式直接复用到了 Log，说明「controller → service → dao」的分层已经上手。
> **备注（不计分）**：① `LogController.list()` 是 `private`，写成 `public` 更规范（目前能返回说明 Spring 反射调用没问题，但没必要）；② 同样残留了 `ResourceUtils`、`Collectors` 等未用的 import；③ `LogDaoImpl` 里 `collect(Collectors.toList())` 可简化为 `.toList()`（JDK 16+）。
> **错因分类**：无
> **依据**：[[16-SpringBoot]]「三层架构」「IOC&DI」
> **下一步**：进入下一题 / 本份完成。
<!-- /study-loop:grade -->
