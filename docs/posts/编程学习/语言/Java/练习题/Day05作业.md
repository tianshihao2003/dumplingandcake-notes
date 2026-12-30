---
title: "Day05作业"
date: 2026-12-29
cover: false
---
## 一、单选题（9 道）

### 1. 以下四种权限修饰符，访问范围从大到小排序正确的是（　A　）

- A. public > protected > 缺省 > private
- B. public > 缺省 > protected > private
- C. private > protected > 缺省 > public
- D. protected > public > 缺省 > private

<!-- study-loop:grade q=Q01 attempt=1 date=2026-12-27 grade=通过 score=1/1 -->
> [!success] 批改：Q01 ｜ 通过 ｜ 1/1
> 选 A 正确。访问范围从大到小：`public` > `protected` > 缺省（default） > `private`。
> **依据**：[[07-多态、抽象类、接口、权限修饰符]]
<!-- /study-loop:grade -->

### 2. 关于函数式接口说法错误的是（　C　）

- A. 只能有一个抽象方法
- B. 可以用 `@FunctionalInterface` 注解校验
- C. 可以存在多个抽象方法
- D. 可以包含默认方法、静态方法

<!-- study-loop:grade q=Q02 attempt=1 date=2026-12-27 grade=通过 score=1/1 -->
> [!success] 批改：Q02 ｜ 通过 ｜ 1/1
> 选 C 正确。函数式接口只能有**一个**抽象方法（`@FunctionalInterface` 可以校验）；它可以有默认方法、静态方法，所以 A、B、D 都是对的，问「错误的是」选 C。
> **依据**：[[12-匿名内部类、Lambda]]「Lambda」
<!-- /study-loop:grade -->

### 3. Stream 流中以下哪个属于中间方法（　C　）

- A. `collect()`
- B. `forEach()`
- C. `filter()`
- D. `toList()`

<!-- study-loop:grade q=Q03 attempt=1 date=2026-12-27 grade=通过 score=1/1 -->
> [!success] 批改：Q03 ｜ 通过 ｜ 1/1
> 选 C 正确。`filter()` 返回 Stream 可以继续链式调用，是中间方法；`collect`、`forEach`、`toList` 都会结束流，是终结方法。
> **依据**：[[13-Stream]]「中间方法」「终结方法」
<!-- /study-loop:grade -->

### 4. 想要将 Stream 流数据存入 Set 集合，使用（B）

- A. `Collectors.toList()`
- B. `Collectors.toSet()`
- C. `Collectors.toMap()`
- D. `Stream.of()`

<!-- study-loop:grade q=Q04 attempt=1 date=2026-12-27 grade=通过 score=1/1 -->
> [!success] 批改：Q04 ｜ 通过 ｜ 1/1
> 选 B 正确。`Collectors.toSet()` 把流收集进 Set；`toList()` 收集成 List，`toMap()` 收集成 Map。
> **依据**：[[13-Stream]]「转换方法」
<!-- /study-loop:grade -->

### 5. 下列属于编译时异常（受检异常）的是（　AB　）

- A. `NullPointerException`
- B. `ArrayIndexOutOfBoundsException`
- C. `ParseException`
- D. `ArithmeticException`

<!-- study-loop:grade q=Q05 attempt=1 date=2026-12-27 grade=未通过 score=0/1 -->
> [!failure] 批改：Q05 ｜ 未通过 ｜ 0/1
> 你答了「AB」，正确答案是 **C**。A `NullPointerException`、B `ArrayIndexOutOfBoundsException`、D `ArithmeticException` 全是 `RuntimeException` 的子类，属于运行时异常；只有 C `ParseException` 继承 `Exception` 而不是 `RuntimeException`，是编译时异常（受检异常）。
> **判断口诀**：名字眼熟不算数，看族谱——继承 `RuntimeException` 的就是非受检，其余 `Exception` 子类才受检。
> **依据**：[[14-异常]]「Java中异常体系」
<!-- /study-loop:grade -->

### 6. 自定义编译时异常，需要继承哪个类（　B　）

- A. `RuntimeException`
- B. `Exception`
- C. `Error`
- D. `Throwable`

<!-- study-loop:grade q=Q06 attempt=1 date=2026-12-27 grade=通过 score=1/1 -->
> [!success] 批改：Q06 ｜ 通过 ｜ 1/1
> 选 B 正确。自定义编译时异常继承 `Exception`；继承 `RuntimeException` 得到的是运行时异常；`Error`、`Throwable` 是更上层的父类。
> **依据**：[[14-异常]]「自定义异常」
<!-- /study-loop:grade -->

### 7. 关于 `throw` 和 `throws` 描述正确的是（　C　）不会

- A. `throws` 写在方法内部，主动抛出异常对象
- B. `throw` 写在方法声明上，声明该方法可能抛出异常
- C. `throw` 用于方法内手动抛出异常实例
- D. 运行时异常必须在方法后加 `throws` 声明

<!-- study-loop:grade q=Q07 attempt=1 date=2026-12-27 grade=通过 score=1/1 -->
> [!success] 批改：Q07 ｜ 通过 ｜ 1/1
> 选 C 正确：`throw` 用在方法体内，手动抛出异常实例。A、B 把两个关键字说反了；D 错，运行时异常不强制写 `throws` 声明。
> **备注（待巩固）**：你旁边标了「不会」——结论对但没把握，这个点进掌握度表标「待巩固」；建议对照 [[14-异常]]「异常处理」，把 throw（方法体内动作）和 throws（方法签名声明）各记一句。
> **依据**：[[14-异常]]「抛出异常（throws）」
<!-- /study-loop:grade -->

### 8. Maven 项目中存放 jar 包依赖坐标的文件是（　B　）

- A. `application.properties`
- B. `pom.xml`
- C. `web.xml`
- D. `logback.xml`

<!-- study-loop:grade q=Q08 attempt=1 date=2026-12-27 grade=通过 score=1/1 -->
> [!success] 批改：Q08 ｜ 通过 ｜ 1/1
> 选 B 正确。依赖坐标写在 `pom.xml` 里；`application.properties`、`web.xml`、`logback.xml` 都是配置文件，不管依赖坐标。
> **依据**：[[15-Maven]]「依赖管理」
<!-- /study-loop:grade -->

### 9. Lombok 中 `@Data` 注解不会自动生成以下哪个方法（　不会　）

- A. `getter/setter`
- B. `toString`
- C. 无参构造
- D. `equals`、`hashCode`

<!-- study-loop:grade q=Q09 attempt=1 date=2026-12-27 grade=未通过 score=0/1 -->
> [!failure] 批改：Q09 ｜ 未作答 ｜ 0/1
> 这题空着（写的是「不会」）。Lombok 是预习内容，还没学，不算意外——先把考点记下：`@Data` 自动生成 getter/setter、`toString`、`equals`、`hashCode`；构造方法由 `@NoArgsConstructor` / `@AllArgsConstructor` 单独提供，按讲义口径选 **C**。
> **依据**：Lombok 官方文档 `@Data`（projectlombok.org/features/Data）；[[15-Maven]]
<!-- /study-loop:grade -->

## 二、问答题（5 道）

> 看讲义先预习

### 1. 简述 Java 四种权限修饰符各自的访问范围

答：
public 本类、本包、不同包子类、不同包无关类都可以访问
protected 只有本类、本包、不同包子类可以访问
default 只有本类、本包可以访问
private 只有本类可以访问

<!-- study-loop:grade q=Q10 attempt=1 date=2026-12-27 grade=A score=8/8 -->
> [!success] 批改：Q10 ｜ A 优秀 ｜ 8/8
> | 维度 | 得分 | 依据 |
> |---|---|---|
> | 问题理解 | 2/2 | 四种修饰符都答了，访问主体分成「本类 / 本包 / 不同包子类 / 不同包无关类」 |
> | 思路与步骤 | 3/3 | 四条一一对应、无遗漏：public 四类都行，protected 到「不同包子类」为止，default 到本包，private 只本类 |
> | 方法选择与理由 | 2/2 | 用「哪些能访问」逐条说清，protected 与 public 的差别点出来了 |
> | 边界与验证 | 1/1 | 「不同包子类」「不同包无关类」这两个最容易混的边界都覆盖了 |
> **亮点**：protected 写得最准——「本类、本包、不同包子类」，没把「不同包无关类」算进去。
> **下一步**：这题过关，直接看下一题。
> **依据**：[[07-多态、抽象类、接口、权限修饰符]]
<!-- /study-loop:grade -->

### 2. Java 异常分为哪两大类？二者编译阶段有什么区别

答：
RuntimeException：运行时异常
Exception：编译时异常

<!-- study-loop:grade q=Q11 attempt=1 date=2026-12-27 grade=D score=2/8 -->
> [!warning] 批改：Q11 ｜ D 重学 ｜ 2/8
> | 维度 | 得分 | 依据 |
> |---|---|---|
> | 问题理解 | 1/2 | 你写了「RuntimeException：运行时异常」「Exception：编译时异常」，两类名字对，但把 `Exception` 直接当成了编译时异常 |
> | 思路与步骤 | 1/3 | 没有回答「编译阶段的区别」：编译时异常不处理就编译不过，运行时异常编译器不强制处理 |
> | 方法选择与理由 | 0/2 | 分类依据错了：`RuntimeException` 本身就是 `Exception` 的子类，不是与它并列的两类 |
> | 边界与验证 | 0/1 | 未覆盖：没有举具体的异常类 |
> **缺口**：正确分法——`Exception` 里**除 `RuntimeException` 及其子类以外**的是编译时异常（受检）；`RuntimeException` 及其子类是运行时异常（非受检）。
> **最小修正**：改成「编译时异常 = Exception 除 RuntimeException 及其子类之外的子类，如 IOException、ParseException；运行时异常 = RuntimeException 及其子类，如 NullPointerException」，再补一句：前者编译器强制 try-catch 或 throws，后者不强制。
> **错因分类**：概念混淆
> **依据**：[[14-异常]]「异常体系」
> **下一步**：对照 [[14-异常]] 把异常体系图重画一遍，把这题重写。
<!-- /study-loop:grade -->

### 3. `try-catch` 和 `throws` 两种异常处理方式有什么不同

答：throws处理异常知识抛给调用者，不会真正处理。try-catch会真正处理异常。

<!-- study-loop:grade q=Q12 attempt=1 date=2026-12-27 grade=C score=4/8 -->
> [!warning] 批改：Q12 ｜ C 待补 ｜ 4/8
> | 维度 | 得分 | 依据 |
> |---|---|---|
> | 问题理解 | 2/2 | 你写了「throws 抛给调用者，不会真正处理」「try-catch 会真正处理异常」，核心区别抓到了 |
> | 思路与步骤 | 1/3 | 只给了结论：没写 throws 声明在方法签名后、try-catch 是就地捕获后程序继续执行、受检异常必须二选一 |
> | 方法选择与理由 | 1/2 | 方向对但没展开：throws 之后调用者还得 try-catch 或继续 throws |
> | 边界与验证 | 0/1 | 未覆盖：没有例子 |
> **亮点**：「抛给调用者」这句把 throws 的本质说对了（原句「知识」是「只是」的笔误）。
> **缺口**：缺「声明位置、谁来处理、处理完程序怎么走」三点。
> **最小修正**：补成三句：try-catch 就地捕获，catch 里处理完程序继续；throws 写在方法签名后只做声明，把异常交给调用者，自己不处理；受检异常二者必须选一个。
> **错因分类**：表达不清
> **依据**：[[14-异常]]「异常处理」
> **下一步**：把答案扩成这三句再交。
<!-- /study-loop:grade -->

### 4. Maven 自动下载 jar 包（依赖）的流程是什么

答：本地仓库->私有仓库->官方仓库

<!-- study-loop:grade q=Q13 attempt=1 date=2026-12-27 grade=C score=4/8 -->
> [!warning] 批改：Q13 ｜ C 待补 ｜ 4/8
> | 维度 | 得分 | 依据 |
> |---|---|---|
> | 问题理解 | 2/2 | 你写了「本地仓库->私有仓库->官方仓库」，查找顺序对 |
> | 思路与步骤 | 1/3 | 只给了链路，没写每一步做什么：本地有就直接用；本地没有去私服/镜像下并存回本地；私服没有再由私服去中央仓库拉；都没有则构建失败 |
> | 方法选择与理由 | 1/2 | 「私有仓库/官方仓库」意思到了，课堂口径叫「私服（镜像）/中央仓库」 |
> | 边界与验证 | 0/1 | 未覆盖：没提「同一个 jar 只下载一次，之后读本地」 |
> **缺口**：流程题只写箭头不够，要补「每一步谁在做什么」。
> **最小修正**：在链路后面补一句：优先查本地仓库（`~/.m2/repository`），没有再去配置的镜像/私服（如阿里云）下载并存进本地；私服也没有，由私服去中央仓库拉取并缓存，之后都直接读本地。
> **错因分类**：表达不清
> **依据**：[[15-Maven]]「仓库的分类」
> **下一步**：按「先本地 → 再远程 → 下回本地」讲一遍。
<!-- /study-loop:grade -->

### 5. 简述 Lombok 中 `@Data`、`@NoArgsConstructor`、`@AllArgsConstructor` 三个注解的作用

答：Lombok是什么？不会

<!-- study-loop:grade q=Q14 attempt=1 date=2026-12-27 grade=D score=0/8 -->
> [!warning] 批改：Q14 ｜ D 重学 ｜ 0/8
> | 维度 | 得分 | 依据 |
> |---|---|---|
> | 问题理解 | 0/2 | 你写了「Lombok 是什么？不会」——未作答 |
> | 思路与步骤 | 0/3 | 未覆盖 |
> | 方法选择与理由 | 0/2 | 未覆盖 |
> | 边界与验证 | 0/1 | 未覆盖 |
> **说明**：这题是预习内容，还没学到不用紧张；既然写进作业了，先记个「待补」。
> **最小修正**：`@Data` = getter/setter + toString + equals + hashCode；`@NoArgsConstructor` = 无参构造；`@AllArgsConstructor` = 全参构造。
> **错因分类**：概念混淆（未作答）
> **依据**：Lombok 官方文档（projectlombok.org/features/Data）
> **下一步**：等讲义讲到 Lombok 时回来补这题。
<!-- /study-loop:grade -->

## 三、编程题（4 道）

### 1. Maven 项目环境搭建

创建 Maven 项目，`pom` 引入 `hutool-all`、`lombok` 依赖。

> 还没讲如何引入依赖，可以先不用引入，直接进行第 2 题。

1. 使用 Hutool 判断集合是否为空。
    - 提示：`CollUtil.isNotEmpty(list);`、`CollUtil.isEmpty(list);`
2. 使用 Lombok 的 `@Data`、全参 / 无参构造创建 `User` 实体类，实例化并打印对象。

> 在刚刚搭建的项目中编写代码，完成下面功能。

### 2. 定义一个集合中有如下 7 个元素：黄药师，冯蘅，郭靖，黄蓉，郭芙，郭襄，郭破虏，使用 Stream 完成下面需求

1. 将以「郭」字开头的元素存入新数组，并打印。
2. 取出前 2 个元素并在控制台打印输出。
3. 取出后 2 个元素并在控制台打印输出。
4. 统计名字三个字的人数。

### 3. 创建一个类，在 `main` 方法中完成如下操作

1. 创建一个集合，存储多个字符串元素 `{"张三丰", "张无忌", "张翠山", "王二麻子", "张良", "谢广坤", "张三丰"}`。
2. 使用 Stream 流把集合中重复的元素过滤掉，并进行打印。
3. 使用 Stream 流把集合中 `"张"` 字开头且长度为 3 的元素筛选出来，并转成一个 `Set` 集合遍历输出。

### 4. 创建一个包含多个员工对象的 `List` 集合（员工属性：姓名、年龄、薪资、部门）

1. 筛选出薪资大于 10000 的员工。
2. 按薪资降序排序。
3. 跳过前 2 名，取接下来 3 名员工，并将这 3 名员工的姓名收集到一个新的 `List` 中并输出。

```java
List<Employee> employees = new ArrayList<>();
employees.add(new Employee("张三", 28, 9500, "技术部"));
employees.add(new Employee("李四", 32, 15000, "技术部"));
employees.add(new Employee("王五", 45, 18000, "技术部"));
employees.add(new Employee("赵六", 26, 7500, "市场部"));
employees.add(new Employee("孙七", 38, 12000, "市场部"));
employees.add(new Employee("周八", 29, 6800, "市场部"));
employees.add(new Employee("吴九", 41, 11000, "人事部"));
employees.add(new Employee("郑十", 33, 9200, "人事部"));
employees.add(new Employee("陈十一", 27, 13500, "技术部"));
employees.add(new Employee("林十二", 36, 10500, "人事部"));
employees.add(new Employee("黄十三", 30, 8800, "财务部"));
employees.add(new Employee("刘十四", 42, 16000, "财务部"));
```

<!-- study-loop:grade q=Q15 attempt=1 date=2026-12-29 grade=通过 score=4/4 -->
> [!success] 批改：Q15 ｜ 通过 ｜ 4/4
> | 维度 | 得分 | 依据 |
> |---|---|---|
> | 可运行 | 1/1 | `mvn -o compile` 退出码 0；`java com.itheima.demo1.HutoolListDemo` 退出码 0 |
> | 验收标准 | 2/2 | `pom.xml` 引入 `cn.hutool:hutool-all:5.8.22` 与 `org.projectlombok:lombok:1.18.30`；`HutoolListDemo` 用 `CollUtil.isNotEmpty` / `CollUtil.isEmpty` 各判了有元素的 `list01` 和空 `list02`；`User` 贴了 `@Data` + `@AllArgsConstructor` + `@NoArgsConstructor`，用全参构造 `new User("张三", 18)` 实例化并打印 |
> | 输出证据 | 1/1 | 代跑输出：`true`、`false`、`false`、`true`、`User(name=张三, age=18)`，与预期一致 |
> **亮点**：Lombok 三个注解一次配齐，`@Data` 生成的 `toString` 直接打印出字段值；`pom.xml` 的 `lombok` 正确标了 `provided`。
> **备注（不计分）**：包名 `com.itheima.Demo2` / `com.itheima.demo3` 用大写开头，Java 包名规范是全小写（`demo2`）；`Employee.age` 定义成了 `double`，年龄用 `int` 更合适（不影响本题结果）。
> **错因分类**：无
> **依据**：[[13-Stream]]、[[15-Maven]]「依赖管理」、[[Lombok与常用注解]]
> **下一步**：进入下一题。
<!-- /study-loop:grade -->

<!-- study-loop:grade q=Q16 attempt=1 date=2026-12-29 grade=部分通过 score=3/4 -->
> [!warning] 批改：Q16 ｜ 部分通过 ｜ 3/4
> | 维度 | 得分 | 依据 |
> |---|---|---|
> | 可运行 | 1/1 | `HomeWork02` 编译通过，代跑退出码 0 |
> | 验收标准 | 1/2 | 4 个小问都做了，但全部是手写 for 循环，没用 Stream：①「郭」开头用 `for + startsWith` 塞进 `newList`（不是 Stream，也没按「新数组」用 `toArray`）；②③ 前 2 / 后 2 用 `for` 按索引 `get(i)`；④ 三个字人数用 `for + length() == 3` 计数 |
> | 输出证据 | 1/1 | 代跑输出：`[郭靖, 郭芙, 郭襄, 郭破虏]`、`[黄药师, 冯蘅]`、`[郭襄, 郭破虏]`、`名字三个字的人数: 2`；结果数字都对（三字名是黄药师、郭破虏，共 2 个） |
> **亮点**：结果全对——「郭」开头 4 人、前二 / 后二、三字名 2 人都没数错，说明题意理解了。
> **缺口**：题目要求「使用 Stream 完成」，但 4 个小问全用 for 循环；②③④ 的结果对，但方法不是本题要练的 `filter` / `limit` / `skip` / `count`。
> **最小修正**：4 问各换一条 Stream 链——① `list.stream().filter(n -> n.startsWith("郭")).toArray(String[]::new)`；② `list.stream().limit(2).forEach(System.out::println)`；③ `list.stream().skip(list.size() - 2).forEach(System.out::println)`；④ `list.stream().filter(n -> n.length() == 3).count()`。
> **错因分类**：方法误用（用了 for 循环，没用 Stream）
> **依据**：[[13-Stream]]「中间方法」「终结方法」「转换方法」
> **下一步**：用 Stream 重写这 4 问再交（验证题见错题本）。
<!-- /study-loop:grade -->

<!-- study-loop:grade q=Q17 attempt=1 date=2026-12-29 grade=通过 score=4/4 -->
> [!success] 批改：Q17 ｜ 通过 ｜ 4/4
> | 维度 | 得分 | 依据 |
> |---|---|---|
> | 可运行 | 1/1 | `Homework03` 编译通过，代跑退出码 0 |
> | 验收标准 | 2/2 | ① `list.stream().distinct()` 去重后 `forEach` 打印；② `filter(name -> name.startsWith("张") && name.length() == 3).collect(Collectors.toSet())` 转成 `Set` 并 `forEach` 输出 |
> | 输出证据 | 1/1 | 代跑输出：`张三丰 张无忌 张翠山 王二麻子 张良 谢广坤`（7 个元素去重后 6 个）；`张翠山 张三丰 张无忌`（Set 里 3 人）——与预期一致 |
> **亮点**：用 `List.of(...)` 建集合很简洁；`distinct` + `filter` + `collect(Collectors.toSet())` 串得完整；注释把 `distinct` / `filter` / `collect` / `Collectors.toSet` 的作用写清了。
> **备注（不计分）**：第一组用 `System.out.print(name + " ")` 打在一行，末尾多了一个空格；第二组 `Set` 用 `forEach` 打印时也没换行收尾（可改用 `System.out.println(filteredSet)` 直接打印集合）。
> **错因分类**：无
> **依据**：[[13-Stream]]「中间方法」「转换方法」
> **下一步**：进入下一题。
<!-- /study-loop:grade -->

<!-- study-loop:grade q=Q18 attempt=1 date=2026-12-29 grade=通过 score=4/4 -->
> [!success] 批改：Q18 ｜ 通过 ｜ 4/4
> | 维度 | 得分 | 依据 |
> |---|---|---|
> | 可运行 | 1/1 | `Homework04` 编译通过，代跑退出码 0 |
> | 验收标准 | 2/2 | ① `filter(e -> e.getSalary() > 10000)` 筛出 7 人；② 用 `Double.compare(e2.getSalary(), e1.getSalary())` 降序排；③ `skip(2).limit(3).map(Employee::getName)` 收集到 `List` 输出 |
> | 输出证据 | 1/1 | 代跑输出：薪资 > 10000 的 7 人按 18000→16000→15000→13500→12000→11000→10500 降序；`skip(2).limit(3)` 得到 `李四、陈十一、孙七`——与预期一致 |
> **亮点**：三段式（筛 → 排 → 跳取）都对；`Employee` 用 `@Data` 拿到了 getter；注释里把 `collect` 三参数、`Double.compare`、`map` 方法引用都解释了一遍，理解到位。
> **备注（不计分）**：第三段 `filteredEmployees.stream()` 单独再起一条流可以，但前面筛 + 排也能串成一条链（`employees.stream().filter(...).sorted(...).skip(2).limit(3)...`）；`collect(ArrayList::new, ArrayList::add, ArrayList::addAll)` 可简化为 `Collectors.toList()` / `.toList()`。
> **错因分类**：无
> **依据**：[[13-Stream]]「中间方法」「转换方法」
> **下一步**：本份作业完成。
<!-- /study-loop:grade -->
