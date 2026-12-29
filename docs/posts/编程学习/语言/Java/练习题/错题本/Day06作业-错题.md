---
tags: [错题, 错题本, Java]
type: 错题本
主题: Java
来源: Day06作业
date: 2026-12-29
更新: 2026-12-29
cover: false
title: "Day06作业-错题"
---

# Day06作业 · 错题本

> 这里只放批改判定为错题的题；先看「原题」重做，做完再展开「答案与解析」核对。
> 每道错题末尾有 1 道**验证题**（验证 1~6）：看完解析当场做，答案折叠在里面，先做再展开。
> Q20 留到复习卷出验证题；编程题 2 道（Q25–Q26）通过，不在本册。

## 错题一览

| 题号 | 知识点 | 错因分类 | 状态 |
|---|---|---|---|
| Q16 | 依赖注入 @Autowired 与 @Component 的区别 | 概念混淆 | 待重做 |
| Q19 | @GetMapping / @PostMapping / @RequestMapping | 语法API · 表达不清 | 待重做 |
| Q20 | resources 与 resources/static 目录 | 表达不清 | 待重做 |
| Q21 | 三层架构职责与完整执行流程 | 审题遗漏 | 待重做 |
| Q22 | 直接 new 的耦合问题与 IOC 解决 | 表达不清 | 待重做 |
| Q23 | @Component 与三个衍生注解 | 概念混淆 · 表达不清 | 待重做 |
| Q24 | @Primary / @Qualifier 注入冲突 | 表达不清 | 待重做 |

## Q16 · 依赖注入 @Autowired 与 @Component 的区别

- [x] 重做 1 ✅ 2026-12-29
- **原题**：实现依赖注入、自动装配 Bean 对象的注解是（　）A. `@Component` B. `@Autowired` C. `@RestController` D. `@Service`
- **我的答案**：A
- **批改结论**：未通过 0/1 ｜ 错因：概念混淆
- **错在哪**：把 `@Component` 当成了依赖注入的注解。`@Component` 管「对象怎么进容器」（IOC），`@Autowired` 才管「从容器里把对象拿过来」（DI）。
- **最小修正**：记住一对：`@Component` → 声明 Bean 进容器；`@Autowired` → 从容器注入。
- **来源**：[[Day06作业]] · Q16
- **知识点**：IOC / DI 注解区分

> [!success]- 答案与解析
> **正确答案**：B
> **解析**：`@Autowired` 是「依赖注入、自动装配」：去 IOC 容器里找某个类型的对象并注入进来。`@Component` 是把对象交给容器创建的注解（IOC）；`@RestController`、`@Service` 是声明控制层、业务层 Bean 的衍生注解。原笔记 [[16-SpringBoot]]「IOC&DI › 介绍」「DI 扩展」。

---

> [!question] 验证 1（换场景）
> 你在 Service 实现类上写了 `@Service`，现在 Controller 里想用这个 Service 对象——不 `new`，怎么拿到？
>
> - A. 在 Controller 的字段上写 `@Service`
> - B. 在 Controller 的字段上写 `@Autowired`
> - C. 在 Controller 的字段上写 `@Component`
> - D. 只能在 Controller 里 `new` 一个

B

> [!success]- 验证 1 答案与解析
> **答案**：B
> **解析**：`@Service` 负责把 Service 对象放进容器（IOC），`@Autowired` 负责从容器里把它注入到 Controller（DI）——两者各管一半，别写反。

## Q19 · @GetMapping / @PostMapping / @RequestMapping

- [x] 重做 1 ✅ 2026-12-29
- **原题**：@GetMapping、@PostMapping、@RequestMapping 三者区别是什么
- **我的答案**：
```
@GetMapping：仅接收GET请求，查询类借口专用
@PostMapping：仅接受POST请求，新增数据借口专用
@RequestMaping：通用映射，可接受所有请求方式，开发中不推荐滥用
```
- **批改结论**：B 合格 5/8 ｜ 错因：语法API、表达不清
- **错在哪**：三条定位都对，但 `@RequestMaping` 拼写少了 t（应为 `@RequestMapping`），「借口」应为「接口」；说明「不推荐滥用」却没给理由；缺 `@PutMapping` / `@DeleteMapping` 和示例。
- **最小修正**：改对拼写，补一句「开发中按语义选 @GetMapping / @PostMapping / @PutMapping / @DeleteMapping；@RequestMapping 通用，不利于接口规范管理」+ 例子 `@GetMapping("/depts")`。
- **来源**：[[Day06作业]] · Q19
- **知识点**：请求映射注解

> [!success]- 答案与解析
> **正确答案（要点）**：
> 1. `@GetMapping`：只接收 GET 请求，查询类接口专用。
> 2. `@PostMapping`：只接收 POST 请求，新增数据接口专用。
> 3. `@RequestMapping`：通用映射，可接收所有请求方式；开发中不推荐滥用（不利于接口规范管理）。
> 4. 同类还有 `@PutMapping`（修改）、`@DeleteMapping`（删除），按接口语义选对应注解。
> **解析**：按接口语义选对应注解——查询 `@GetMapping`、新增 `@PostMapping`、修改 `@PutMapping`、删除 `@DeleteMapping`；`@RequestMapping` 通用但不利于接口规范管理。例：`@GetMapping("/depts")`。原笔记 [[16-SpringBoot]]「项目入门 › Controller」。

---

> [!question] 验证 2（换场景）
> 页面要调用后端「根据 id 删除一个部门」的接口，方法上应该用哪个注解？
>
> - A. `@GetMapping`
> - B. `@PostMapping`
> - C. `@DeleteMapping`
> - D. `@RequestMapping`

C

> [!success]- 验证 2 答案与解析
> **答案**：C
> **解析**：删除按语义用 `@DeleteMapping`；查询用 `@GetMapping`、新增用 `@PostMapping`、修改用 `@PutMapping`。`@RequestMapping` 虽然通用，但不利于接口规范管理。

## Q20 · resources 与 resources/static 目录

- [x] 重做 1 ✅ 2026-12-29
- **原题**：SpringBoot 中 resources、resources/static 两个目录分别存放什么文件？
- **我的答案**：
```
resources：存放项目配置文件
resources/static： 存放前端页面，图片，下载的文件等 【还没用到，先了解】
```
- **批改结论**：B 合格 5/8 ｜ 错因：表达不清
- **错在哪**：两个目录放什么都说对了，但没写具体文件（`application.yml`、`dept.txt`、`dept.html`），没提为什么这么分，也没有访问路径示例。
- **最小修正**：补一句「resources 放 application.yml 和 dept.txt；resources/static 放 dept.html，浏览器访问 `http://localhost:8080/dept.html` 就能打开」。
- **来源**：[[Day06作业]] · Q20
- **知识点**：SpringBoot 目录结构
- **备注**：本节的验证题留到下一次复习卷。

> [!success]- 答案与解析
> **正确答案（要点）**：
> 1. `resources`：`application.yml` / `application.properties` 等配置文件，以及 `dept.txt`、`log.txt` 这类数据文件。
> 2. `resources/static`：静态资源——`dept.html`、`log.html`、js、图片等；浏览器访问 `http://localhost:8080/dept.html` 可直接打开。
> **解析**：配置和数据、静态页面各归其位：`resources` 根下放配置（`application.yml`）与数据（`dept.txt`）；`resources/static` 放页面（`dept.html`），浏览器访问 `http://localhost:8080/dept.html` 可直接打开。原笔记 [[16-SpringBoot]]「细节 › 配置文件」。

## Q21 · 三层架构职责与完整执行流程

- [x] 重做 1 ✅ 2026-12-29
- **原题**：简述三层架构 Controller、Service、Dao 三层各自职责与完整执行流程
- **我的答案**：
```
Controller：请求接收与响应的核心层，主要写接收前端请求的接口
Service：业务逻辑层，主要负责业务逻辑的编写
Dao：数据访问层,主要负责编写操作数据库的逻辑代码。
```
- **批改结论**：C 待补 4/8 ｜ 错因：审题遗漏
- **错在哪**：三层职责都对，但题目问的是「职责与**完整执行流程**」——调用链没答：前端请求 → Controller → Service → Dao → 结果逐层返回 → 响应前端。
- **最小修正**：补一句流程：前端请求 → Controller（接收、调 Service）→ Service（业务逻辑、调 Dao）→ Dao（读数据库/文件）→ 结果逐层返回 → Controller 返回响应给前端。
- **来源**：[[Day06作业]] · Q21
- **知识点**：三层架构

> [!success]- 答案与解析
> **正确答案（要点）**：
> 1. Controller：接收前端请求、返回响应（请求接收与响应的核心层）。
> 2. Service：处理业务逻辑。
> 3. Dao：数据访问层，操作数据库（本项目里是读 txt 文件）。
> 4. 执行流程：前端请求 → Controller → Service → Dao → 数据库/文件 → 结果逐层返回 → Controller 响应前端。
> **解析**：三层职责 + 调用链（谁调谁、结果怎么回来）都要答到；本项目里 Dao 读的是 txt 文件。原笔记 [[16-SpringBoot]]「三层架构」。

---

> [!question] 验证 3（换场景）
> 你启动项目后访问 `http://localhost:8080/depts`，页面拿到了部门数据。请按顺序说出这次请求经过了哪几层、每一层做了什么。

前端请求->Controller->Service->Dao->数据库/文件->结果逐层返回->Controller相应给前端.

> [!success]- 验证 3 答案与解析
> **答案**：前端请求 → **Controller**（`DeptController` 接收请求，调 `deptService.getAll()`）→ **Service**（`DeptServiceImpl` 处理业务，调 `deptDao.getAll()`）→ **Dao**（`DeptDaoImpl` 读 `dept.txt` 组装成 `List<Dept>`）→ 结果逐层返回 → Controller 把 JSON 响应给前端。
> **解析**：三层是「去」的链路，结果再「原路返回」；每层只干自己的活，层与层通过接口调用。

## Q22 · 直接 new 的耦合问题与 IOC 解决

- [x] 重做 1 ✅ 2026-12-29
- **原题**：直接 new 对象存在什么耦合问题？IOC 控制反转如何解决该问题？
- **我的答案**：
```
直接new对象的话，被new的对象如果做了修改，创建对象的代码也要做修改。
IOC是通过@Component注解把对象的创建交给SpringBoot，由SpringBoot自主常见对象，存储到容器中。
```
- **批改结论**：B 合格 5/8 ｜ 错因：表达不清
- **错在哪**：方向对，但只讲了 IOC 的「交出去」，没讲 DI 的「拿进来」（`@Autowired`）；没对比换实现前后的差别；「常见对象」应为「创建对象」。
- **最小修正**：补一句「需要时用 `@Autowired` 从容器注入；换实现只改容器里的声明，调用方不用动」；把「常见对象」改成「创建对象」。
- **来源**：[[Day06作业]] · Q22
- **知识点**：IOC / DI

> [!success]- 答案与解析
> **正确答案（要点）**：
> 1. 耦合问题：`new` 写在代码里 → 被 new 的实现一改（换类、改构造），调用处就得跟着改；层与层强耦合，不好扩展、不好测试。
> 2. 解决：把对象创建权交给 Spring IOC 容器——用 `@Component`（或 `@Service`、`@Repository`、`@RestController`）把对象交给 Spring 创建并存入容器；需要时用 `@Autowired` 从容器注入。
> 3. 效果：换实现不用改调用方代码。
> **解析**：讲清耦合问题 + 「交容器」与「`@Autowired` 注入」两个环节，再落到「换实现不用改调用方」。原笔记 [[16-SpringBoot]]「IOC&DI」。

---

> [!question] 验证 4（换场景）
> 某 Service 里原本写着 `private DeptDao deptDao = new DeptDaoImpl();`，现在改成「接口 + 两个实现类（DeptDaoImpl、DeptDaoImpl2）」，并且以后可能换实现。
>
> 1. 不改用 IOC 时，换实现要改哪里？
> 2. 改用 IOC/DI 后，换实现要改哪里？
 
> [!success]- 验证 4 答案与解析
> **答案**：1. 不改 IOC：要在 `new DeptDaoImpl()` 这行改成 `new DeptDaoImpl2()`，所有 `new` 了旧实现的地方都得改。2. 用 IOC/DI：实现类上 `@Repository` 交给容器，Service 里只写 `@Autowired private DeptDao deptDao;`，换实现只改容器里的声明（或加 `@Primary` / `@Qualifier` 选一个），调用方代码不动。
> **解析**：IOC 解决的就是「谁负责创建对象」的问题，把 `new` 从代码里拿掉。

## Q23 · @Component 与三个衍生注解

- [x] 重做 1 ✅ 2026-12-29
- **原题**：@Component、@RestController、@Service、@Repository 四个注解关系与使用场景分别是什么？
- **我的答案**：
```
@component：是用来控制反转的，可用在控制层、业务层、数据访问层中。
@RestController：是用来标注在控制层的类上的，不能被@Component替代。
@Service：是标注在业务类上的，和@Compontent标注实现的效果一样，并且能达到规范代码的作用。
@Repository：是标注在数据访问层类上的，和@Compontent标注实现的效果一样，并且能达到规范代码的作用。
```
- **批改结论**：B 合格 5/8 ｜ 错因：概念混淆、表达不清
- **错在哪**：① 缺关键关系：`@RestController`、`@Service`、`@Repository` 都是 `@Component` 的**衍生注解**，不是「效果一样」的并列注解；② `@Component` 是「不属于控制层/业务层/数据访问层时」的通用注解，说成「可用在控制层」不对；③ `@Compontent` 拼写应为 `@Component`。
- **最小修正**：把「@Component 可用在控制层」改成「@Component 是通用声明注解，RestController、Service、Repository 都是它的衍生注解，分别标在对应层」，并改对拼写。
- **来源**：[[Day06作业]] · Q23
- **知识点**：Spring 注解体系

> [!success]- 答案与解析
> **正确答案（要点）**：
> 1. `@RestController`、`@Service`、`@Repository` 都是 `@Component` 的**衍生注解**，四个都能声明 Bean。
> 2. `@Component`：通用基础注解，不属于控制层/业务层/数据访问层时用。
> 3. `@RestController`：控制层类上（声明控制器 Bean 只能用 `@RestController`，不能用 `@Component` 替代）。
> 4. `@Service`：业务层类上；`@Repository`：数据访问层实现类上。
> **解析**：点出「衍生注解」关系 + 四个各自的使用场景；边界是「控制层声明 Bean 只能用 `@RestController`，不能用 `@Component` 替代」。原笔记 [[16-SpringBoot]]「IOC 扩展 › 注解补充」。

---

> [!question] 验证 5（换场景）
> 下面关于四个注解的说法，正确的是？
>
> - A. `@Component` 可以替代 `@RestController` 来声明控制器
> - B. `@RestController`、`@Service`、`@Repository` 都是 `@Component` 的衍生注解
> - C. `@Repository` 标注在业务层类上
> - D. 四个注解里只有 `@Component` 能把对象放进容器

> [!success]- 验证 5 答案与解析
> **答案**：B
> **解析**：三个都是 `@Component` 的衍生注解，按层贴在不同类上；A 错（控制层声明 Bean 只能用 `@RestController`）；C 错（`@Repository` 在数据访问层）；D 错（四个都能声明 Bean）。

## Q24 · @Primary / @Qualifier 注入冲突

- [x] 重做 1 ✅ 2026-12-29
- **原题**：IOC 容器存在多个同类型 Bean 时，提供两种解决注入冲突的方案并简单说明用法
- **我的答案**：
```
使用@Primary注解标注的实现类优先在IOC容器中被Spring选择。
使用@Qualifier配合@Autowired注解，表示按照bean的id从Spring容器中获取对象。
```
- **批改结论**：B 合格 6/8 ｜ 错因：表达不清
- **错在哪**：两种方案与用法都对；缺「为什么会有冲突」（`@Autowired` 按类型找，同类型多个就报错）和 `@Qualifier("userService1")` 的参数形式示例。
- **最小修正**：开头补一句「@Autowired 按类型注入，同类型 Bean 有多个时会报错」，并给 `@Qualifier("userService1")` 一个例子。
- **来源**：[[Day06作业]] · Q24
- **知识点**：依赖注入 · 注入冲突

> [!success]- 答案与解析
> **正确答案（要点）**：
> 1. 冲突原因：`@Autowired` 按类型注入，容器里同类型 Bean 有多个时找不到唯一的一个会报错。
> 2. `@Primary`：标在实现类上，这个实现类优先被 Spring 选中。
> 3. `@Qualifier`：配合 `@Autowired` 使用，按 bean 的 id（名称）从容器中获取对象。
> 4. 补充：`@Resource` 按名称注入，但不推荐。
> **解析**：两种方案各自用法 + 区别（`@Primary` 是「优先选我」，`@Qualifier` 是「按名字拿」）。原笔记 [[16-SpringBoot]]「DI 扩展 › 解决方案」。

---

> [!question] 验证 6（换场景）
> 容器里有两个 `UserService` 实现：`UserServiceImpl1` 和 `UserServiceImpl2`，Controller 里 `@Autowired private UserService userService;` 启动报错了。
>
> 1. 想默认用 `UserServiceImpl1`，它在类上贴什么注解？
> 2. 想显式指定用 `UserServiceImpl2`，在 Controller 的字段上怎么写？

> [!success]- 验证 6 答案与解析
> **答案**：1. 在 `UserServiceImpl1` 类上贴 `@Primary`；2. 在 Controller 字段上写 `@Qualifier("userServiceImpl2")`（配合 `@Autowired`），按 bean 的 id 取。
> **解析**：`@Primary` 是「优先选我」，`@Qualifier` 是「按名字拿」；两者都是解决同类型多 Bean 的冲突。
