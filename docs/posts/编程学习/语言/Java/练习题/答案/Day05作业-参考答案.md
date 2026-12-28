---
type: 参考答案
主题: Java
模块: Day05
date: 2026-12-27
cover: false
title: "Day05作业-参考答案"
---

# Day05作业 参考答案

> 对应题目：[[Day05作业]]。选择题给正确项和干扰项诊断；问答题给口述版要点；编程题 4 道团长还没写，参考代码等批改编程题时再补。

## 一、单选题

### Q01.
- **答案：A**
- 解析：访问范围从大到小：`public` > `protected` > 缺省（default） > `private`。
- 依据：[[07-多态、抽象类、接口、权限修饰符]]

### Q02.
- **答案：C**
- 解析：函数式接口只能有**一个**抽象方法（可用 `@FunctionalInterface` 校验），但可以有默认方法、静态方法；所以「可以存在多个抽象方法」是错的。
- 依据：[[12-匿名内部类、Lambda]]「Lambda」

### Q03.
- **答案：C**
- 解析：`filter()` 返回 Stream，可以继续链式调用，是中间方法；`collect`、`forEach`、`toList` 都会结束流，是终结方法。
- 依据：[[13-Stream]]「中间方法」「终结方法」

### Q04.
- **答案：B**
- 解析：`Collectors.toSet()` 把流收集进 Set；`toList()` 得到 List，`toMap()` 得到 Map。
- 依据：[[13-Stream]]「转换方法」

### Q05.
- **答案：C**
- 解析：`NullPointerException`、`ArrayIndexOutOfBoundsException`、`ArithmeticException` 都是 `RuntimeException` 的子类（运行时异常）；`ParseException` 继承 `Exception` 且不在 `RuntimeException` 分支，是编译时异常（受检异常）。
- 干扰项诊断：A、B、D 都是「名字最眼熟」的异常，判断受检与否只看它是不是 `RuntimeException` 的子类。
- 依据：[[14-异常]]「Java中异常体系」

### Q06.
- **答案：B**
- 解析：自定义编译时异常继承 `Exception`；继承 `RuntimeException` 得到的是运行时异常；`Error`、`Throwable` 是更上层的父类。
- 依据：[[14-异常]]「自定义异常」

### Q07.
- **答案：C**
- 解析：`throw` 用在方法体内，手动抛出异常对象；`throws` 声明在方法签名后；运行时异常不强制 `throws` 声明。
- 依据：[[14-异常]]「抛出异常（throws）」

### Q08.
- **答案：B**
- 解析：依赖坐标写在 `pom.xml`；`application.properties`、`web.xml`、`logback.xml` 都是配置文件。
- 依据：[[15-Maven]]「依赖管理」

### Q09.
- **答案：C**
- 解析：`@Data` 自动生成 getter/setter、`toString`、`equals`、`hashCode`；无参构造由 `@NoArgsConstructor` 负责，所以「不会自动生成无参构造」选 C。
- 补充：按 Lombok 官方文档，`@Data` 内含 `@RequiredArgsConstructor`，类里没有 final / `@NonNull` 字段时会顺带得到一个无参构造；本题按讲义口径（构造注解单独加）选 C。
- 依据：Lombok 官方文档 `@Data`（https://projectlombok.org/features/Data）

## 二、问答题

### Q10. 四种权限修饰符的访问范围
- **参考要点**：
  - `public`：本类、本包、不同包的子类、不同包的无关类都能访问。
  - `protected`：本类、本包、不同包的子类可以访问（不同包无关类不行）。
  - 缺省（default）：本类、本包可以访问。
  - `private`：只有本类可以访问。
- **评分要点**：四种各写清范围得基本分；`protected` 与 `public` 的差别（不同包无关类）是加分边界。
- 依据：[[07-多态、抽象类、接口、权限修饰符]]

### Q11. Java 异常的两大类及编译阶段区别
- **参考要点**：
  - 两大类：**编译时异常（受检异常）** 和 **运行时异常（非受检异常）**。
  - 分法：`RuntimeException` 及其子类 = 运行时异常；`Exception` 中除它以外的子类 = 编译时异常（`RuntimeException` 本身也是 `Exception` 的子类，不是并列关系）。
  - 编译阶段区别：编译时异常编译器强制处理（`try-catch` 或 `throws`），不处理就编译不通过；运行时异常编译期不强制处理，运行到才可能抛。
  - 例子：编译时 `IOException`、`ParseException`、`SQLException`；运行时 `NullPointerException`、`ArithmeticException`、`ArrayIndexOutOfBoundsException`。
- 依据：[[14-异常]]「Java中异常体系」

### Q12. try-catch 与 throws 的区别
- **参考要点**：
  - `try-catch`：就地捕获，在 catch 里真正处理，处理完程序继续往下走。
  - `throws`：写在方法签名后，只声明「这个方法可能抛这些异常」，自己不处理，把异常交给调用者；调用者还得 `try-catch` 或继续 `throws`。
  - 受检异常必须二选一；运行时异常可以不声明 `throws`。
- 依据：[[14-异常]]「异常处理」

### Q13. Maven 自动下载 jar 包（依赖）的流程
- **参考要点**：
  - 先查**本地仓库**（`~/.m2/repository`）：有就直接用，不再联网。
  - 没有就去配置的**私服 / 镜像**（如阿里云私服）下载，下到的 jar 存进本地仓库。
  - 私服没有，由私服去**中央仓库**（Maven Central）拉取，缓存到私服再给本地。
  - 都没有 → 构建失败；同一个 jar 只下一次，之后都读本地（SNAPSHOT 除外）。
- 依据：[[15-Maven]]「仓库的分类」

### Q14. Lombok 三个注解的作用
- **参考要点**：
  - `@Data`：综合注解，生成 getter/setter、`toString`、`equals`、`hashCode` 等。
  - `@NoArgsConstructor`：生成无参构造方法。
  - `@AllArgsConstructor`：生成全参构造方法。
  - 使用前需在 `pom.xml` 引入 lombok 依赖，IDEA 安装 Lombok 插件。
- 依据：Lombok 官方文档（https://projectlombok.org/features/Data）

## 三、编程题

待补：团长还没写这 4 题，等写完批改时再补参考代码（Q15–Q18）。
