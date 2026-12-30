---
tags: [错题, 错题本, Java]
type: 错题本
主题: Java
来源: Day05作业
date: 2026-12-27
更新: 2026-12-29
cover: false
title: "Day05作业-错题"
---

# Day05作业 · 错题本

> 这里只放批改判定为错题的题；先看「原题」重做，做完再展开「答案与解析」核对。
> 每道错题末尾有 1 道**验证题**（验证 1~7）：看完解析当场做，答案折叠在里面，先做再展开。
> 编程题 4 道（Q15–Q18）已批改：Q15 / Q17 / Q18 通过，Q16 部分通过入本册（验证 7）。

## 错题一览

| 题号 | 知识点 | 错因分类 | 状态 |
|---|---|---|---|
| Q05 | 编译时异常 / 运行时异常分类 | 概念混淆 | 待重做 |
| Q09 | Lombok `@Data` 注解 | 概念混淆 | 待重做 |
| Q11 | 异常的两大类与编译阶段区别 | 概念混淆 | 待重做 |
| Q12 | try-catch 与 throws 的区别 | 表达不清 | 待重做 |
| Q13 | Maven 依赖下载流程 | 表达不清 | 待重做 |
| Q14 | Lombok 常用注解 | 概念混淆（未作答） | 待重做 |
| Q16 | Stream 中间方法 / 终结方法 | 方法误用（用了 for 循环，没用 Stream） | 待重做 |

## Q05 · 编译时异常 / 运行时异常分类

- [x] 重做 1 ✅ 2026-12-27
- **原题**：下列属于编译时异常（受检异常）的是（　）A. `NullPointerException` B. `ArrayIndexOutOfBoundsException` C. `ParseException` D. `ArithmeticException`
- **我的答案**：AB
- **批改结论**：未通过 0/1 ｜ 错因：概念混淆
- **错在哪**：把 `NullPointerException`、`ArrayIndexOutOfBoundsException` 当成了编译时异常；A、B、D 三个都是 `RuntimeException` 的子类，属于运行时异常。
- **最小修正**：判断受检看族谱——继承 `RuntimeException` 的是运行时异常；`ParseException`（以及 `IOException`、`SQLException`）是编译时异常。
- **来源**：[[Day05作业]] · Q05
- **知识点**：异常体系 · 编译时异常判断

> [!success]- 答案与解析
> **正确答案**：C
> **解析**：A、B、D 都继承 `RuntimeException`，编译器不强制处理；C `ParseException` 继承 `Exception` 但不在 `RuntimeException` 分支，属受检异常，必须 try-catch 或 throws。判断受检只看它是不是 `RuntimeException` 的子类。

---

> [!question] 验证 1（换场景）
> 下面四个异常里，哪一个和另外三个「不是一家」——编译器会强制你处理它？
>
> - A. `FileNotFoundException`
> - B. `ClassCastException`
> - C. `ConcurrentModificationException`
> - D. `IllegalStateException`

> [!success]- 验证 1 答案与解析
> **答案**：A
> **解析**：`FileNotFoundException` 继承 `IOException`，是受检异常（编译时异常），必须 try-catch 或 throws；B、C、D 都继承 `RuntimeException`，编译器不强制处理。判断还是那一招：看它是不是 `RuntimeException` 的子类。

## Q09 · Lombok @Data 注解

- [x] 重做 1 ✅ 2026-12-29
- **原题**：Lombok 中 `@Data` 注解不会自动生成以下哪个方法 A. `getter/setter` B. `toString` C. 无参构造 D. `equals`、`hashCode`
- **我的答案**：（不会，未作答）
- **批改结论**：未作答 0/1 ｜ 错因：概念混淆
- **错在哪**：Lombok 是预习内容、还没学到，空着可以理解；考点先记下。
- **最小修正**：`@Data` = getter/setter + toString + equals/hashCode；构造方法用 `@NoArgsConstructor`（无参）/ `@AllArgsConstructor`（全参）单独加。
- **来源**：[[Day05作业]] · Q09
- **知识点**：Lombok 注解
- **卡点本**：[[Lombok与常用注解]]

> [!success]- 答案与解析
> **正确答案**：C
> **解析**：按讲义口径，构造注解与 `@Data` 分开加。补充：官方文档里 `@Data` 内含 `@RequiredArgsConstructor`，类里没有 final / `@NonNull` 字段时会顺带得到一个无参构造；本题按讲义口径选 C。

---

> [!question] 验证 2（换场景）
> 给只有 `private String name; private int age;` 两个字段的类贴了 `@Data`，下面哪个方法**不会**由它生成？D
>
> - A. `getName()`
> - B. `setAge(int age)`
> - C. `toString()`
> - D. `public User(String name, int age)`（全参构造）

> [!success]- 验证 2 答案与解析
> **答案**：D
> **解析**：`@Data` 生成 getter/setter、`toString`、`equals`、`hashCode`；全参构造要另加 `@AllArgsConstructor`（无参构造交给 `@NoArgsConstructor`）。

## Q11 · 异常的两大类与编译阶段区别

- [x] 重做 1 ✅ 2026-12-27
- **原题**：Java 异常分为哪两大类？二者编译阶段有什么区别
- **我的答案**：
```
RuntimeException：运行时异常
Exception：编译时异常
```
- **批改结论**：D 重学 2/8 ｜ 错因：概念混淆
- **错在哪**：把 `Exception` 当成了编译时异常（`RuntimeException` 本身就是 `Exception` 的子类，不是并列的两类）；也没答「编译阶段的区别」。
- **最小修正**：编译时异常 = `Exception` 除 `RuntimeException` 及其子类之外的子类；运行时异常 = `RuntimeException` 及其子类；前者编译器强制处理，后者不强制。
- **来源**：[[Day05作业]] · Q11
- **知识点**：异常体系 · 受检 / 非受检

> [!success]- 答案与解析
> **参考答案**：编译时异常（受检）和运行时异常（非受检）两类。`Exception` 中 `RuntimeException` 及其子类是运行时异常；除它以外的 `Exception` 子类是编译时异常。编译阶段区别：编译时异常不 try-catch / throws 就编译不过；运行时异常编译期不强制处理。
> **解析**：例子——编译时 `IOException`、`ParseException`、`SQLException`；运行时 `NullPointerException`、`ArithmeticException`、`ArrayIndexOutOfBoundsException`。原笔记 [[14-异常]]「Java中异常体系」。

---

> [!question] 验证 3（换场景）
> 小明写 `new FileInputStream("a.txt");`，没 try-catch、也没写 throws，编译报错；写 `int x = 1 / 0;` 却编译通过。
>z
> 这两处各属于哪类异常？为什么一个编译不过、一个能过？

答：
前者是编译时异常，文件可能是文件找不到。
后者是运行时异常，分母不能为0
编译时异常，在编译阶段不加try-catch或throws、throw抛出的话会编译报错。
运行时异常，在编译阶段不受检

> [!success]- 验证 3 答案与解析
> **答案**：前者 `FileNotFoundException` 是编译时异常（受检），编译器强制处理，不处理就编译报错；后者 `ArithmeticException` 是运行时异常（非受检），编译器不强制处理，运行到才抛。
> **解析**：分法还是那条：`RuntimeException` 及其子类 = 运行时异常；其余 `Exception` 子类 = 编译时异常。编译器只管前者。

## Q12 · try-catch 与 throws 的区别

- [x] 重做 1 ✅ 2026-12-29
- **原题**：`try-catch` 和 `throws` 两种异常处理方式有什么不同
- **我的答案**：
```
throws处理异常知识抛给调用者，不会真正处理。try-catch会真正处理异常。
```
- **批改结论**：C 待补 4/8 ｜ 错因：表达不清
- **错在哪**：核心对，但只写了一句：没写 throws 声明在方法签名后、try-catch 就地捕获后程序继续、受检异常必须二选一。
- **最小修正**：补三句：try-catch 就地捕获、catch 里处理完程序继续；throws 写在方法签名后只做声明，把异常交给调用者，自己不处理；受检异常二者必须选一个。
- **来源**：[[Day05作业]] · Q12
- **知识点**：异常处理 · try-catch / throws
- **卡点本**：[[受检异常与运行时异常的处理要求]]

> [!success]- 答案与解析
> **参考答案**：try-catch 就地捕获，在 catch 里真正处理，处理完程序继续往下走；throws 写在方法签名后，只声明「这个方法可能抛这些异常」，自己不处理，把异常交给调用者——调用者还得 try-catch 或继续 throws；受检异常必须二选一，运行时异常可以不声明 throws。原笔记 [[14-异常]]「异常处理」。

---

> [!question] 验证 4（换场景）
> 方法 A 里调用了 `readFile()`，而 `readFile()` 的声明是 `void readFile() throws IOException`。
>
> 1. A 里必须怎么写才编译得过？
> 2. 如果 A 不想处理这个异常，应该怎么写？
> 3. 这和用 try-catch 就地处理有什么不同？

try-catch和throws 异常，二选一。
不想处理就使用throws向上抛出给调用者。
try-catch是就地补货异常并处理，处理完程序继续往下走。

> [!success]- 验证 4 答案与解析
> **答案**：A 要么 `try-catch` 掉，要么在自己的方法签名上也写 `throws IOException`。不想处理就写 `throws IOException`——只是声明、把异常交给调用者；try-catch 是就地捕获并处理，处理完程序继续往下走。
> **解析**：受检异常必须二选一；`throws` 自己不处理，调用者最终还得处理。

## Q13 · Maven 依赖下载流程

- [x] 重做 1 ✅ 2026-12-29
- **原题**：Maven 自动下载 jar 包（依赖）的流程是什么
- **我的答案**：本地仓库->私有仓库->官方仓库
- **批改结论**：C 待补 4/8 ｜ 错因：表达不清
- **错在哪**：只给了箭头链路，没写每步在做什么（本地有就直接用、没有才去远程、下完存回本地、以后读本地）。
- **最小修正**：按「先查本地仓库（`~/.m2/repository`）→ 没有再查私服 / 镜像（如阿里云）→ 私服也没有由它去中央仓库拉 → 下到就存回本地仓库」补全。
- **来源**：[[Day05作业]] · Q13
- **知识点**：Maven 仓库 · 依赖下载

> [!success]- 答案与解析
> **参考答案**：先查本地仓库（`~/.m2/repository`）：有就直接用，不再联网；没有就去配置的私服 / 镜像（如阿里云私服）下载，下到的 jar 存进本地仓库；私服没有，由私服去中央仓库（Maven Central）拉取，缓存到私服再给本地。都没有 → 构建失败；同一个 jar 只下一次，之后都读本地（SNAPSHOT 除外）。原笔记 [[15-Maven]]「仓库的分类」。

---

> [!question] 验证 5（换场景）
> 新项目在 `pom.xml` 里第一次加了 `hutool-all` 依赖并点运行。
>
> 1. Maven 依次去哪几个地方找这个 jar？
> 2. 远程下到之后它存到哪？
> 3. 第二次运行还会联网找它吗？

> [!success]- 验证 5 答案与解析
> **答案**：先查本地仓库（`~/.m2/repository`）→ 没有再查私服/镜像（如阿里云）→ 私服也没有就由它去中央仓库拉；下到后存进本地仓库；第二次直接读本地，不再联网（SNAPSHOT 快照版除外）。
> **解析**：关键是每一步「先本地、后远程、下回本地」的因果，不是只背三个名字。

## Q14 · Lombok 常用注解

- [x] 重做 1 ✅ 2026-12-29
- **原题**：简述 Lombok 中 `@Data`、`@NoArgsConstructor`、`@AllArgsConstructor` 三个注解的作用
- **我的答案**：Lombok是什么？不会
- **批改结论**：D 重学 0/8 ｜ 错因：概念混淆（未作答）
- **错在哪**：未作答；这题是预习内容，还没讲到。
- **最小修正**：`@Data` = getter/setter + toString + equals + hashCode；`@NoArgsConstructor` = 无参构造；`@AllArgsConstructor` = 全参构造。
- **来源**：[[Day05作业]] · Q14
- **知识点**：Lombok 注解
- **卡点本**：[[Lombok与常用注解]]

> [!success]- 答案与解析
> **参考答案**：`@Data`：综合注解，生成 getter/setter、`toString`、`equals`、`hashCode` 等；`@NoArgsConstructor`：生成无参构造方法；`@AllArgsConstructor`：生成全参构造方法。使用前需在 `pom.xml` 引入 lombok 依赖、IDEA 装 Lombok 插件。官方文档 https://projectlombok.org/features/Data。

---

> [!question] 验证 6（换场景）
> `User` 类有 `name`、`age`、`salary` 三个字段。想用 Lombok 拿到 getter/setter，同时还要有无参构造和全参构造——三个注解怎么配？

> [!success]- 验证 6 答案与解析
> **答案**：`@Data`（getter/setter、toString、equals、hashCode）+ `@NoArgsConstructor`（无参构造）+ `@AllArgsConstructor`（全参构造），三个一起贴到类上。
> **解析**：`@Data` 只管 getter/setter 那一套，构造方法要 `@NoArgsConstructor` / `@AllArgsConstructor` 单独补。

## Q16 · Stream 中间方法 / 终结方法

- [x] 重做 1 ✅ 2026-12-29
- **原题**：定义一个集合中有如下 7 个元素：黄药师，冯蘅，郭靖，黄蓉，郭芙，郭襄，郭破虏，使用 Stream 完成下面需求：① 将以「郭」字开头的元素存入新数组，并打印；② 取出前 2 个元素并在控制台打印输出；③ 取出后 2 个元素并在控制台打印输出；④ 统计名字三个字的人数。
- **我的答案**：
```java
// HomeWork02.java：4 个小问全用 for 循环
List<String> newList = new ArrayList<>();
for (String name : list01) {
    if (name.startsWith("郭")) {
        newList.add(name);
    }
}
System.out.println(newList);

List<String> firstTwoElements = new ArrayList<>();
for (int i = 0; i < 2 && i < list01.size(); i++) {
    firstTwoElements.add(list01.get(i));
}
System.out.println(firstTwoElements);

List<String> lastTwoElements = new ArrayList<>();
for (int i = list01.size() - 2; i < list01.size(); i++) {
    lastTwoElements.add(list01.get(i));
}
System.out.println(lastTwoElements);

int countThreeCharNames = 0;
for (String name : list01) {
    if (name.length() == 3) {
        countThreeCharNames++;
    }
}
System.out.println("名字三个字的人数: " + countThreeCharNames);
```
- **批改结论**：部分通过 3/4 ｜ 错因：方法误用（用了 for 循环，没用 Stream）
- **错在哪**：结果全对，但 4 个小问全是手写 for 循环，没用 Stream；题目要求「使用 Stream 完成」，考的是 `filter` / `limit` / `skip` / `count` 这些流方法。
- **最小修正**：4 问各换一条 Stream 链——① `list.stream().filter(n -> n.startsWith("郭")).toArray(String[]::new)`；② `list.stream().limit(2).forEach(System.out::println)`；③ `list.stream().skip(list.size() - 2).forEach(System.out::println)`；④ `list.stream().filter(n -> n.length() == 3).count()`。
- **来源**：[[Day05作业]] · Q16
- **知识点**：Stream 中间方法 / 终结方法 / 转换方法

> [!success]- 答案与解析
> **参考代码**：
> ```java
> List<String> list = List.of("黄药师", "冯蘅", "郭靖", "黄蓉", "郭芙", "郭襄", "郭破虏");
>
> // ① 郭字开头，存入新数组
> String[] guo = list.stream().filter(n -> n.startsWith("郭")).toArray(String[]::new);
> System.out.println(Arrays.toString(guo));
>
> // ② 前 2 个
> list.stream().limit(2).forEach(System.out::println);
>
> // ③ 后 2 个
> list.stream().skip(list.size() - 2).forEach(System.out::println);
>
> // ④ 名字三个字的人数
> long count = list.stream().filter(n -> n.length() == 3).count();
> System.out.println(count);
> ```
> **预期输出**：`[郭靖, 郭芙, 郭襄, 郭破虏]`；`黄药师`、`冯蘅`；`郭襄`、`郭破虏`；`2`。
> **解析**：① `filter` 过滤 + `toArray(String[]::new)` 转新数组；② `limit(n)` 取前 n 个；③ `skip(n)` 跳过前 n 个（后 2 个 = 跳过 `size()-2`）；④ `filter` + `count()` 统计。注意 `count()` 返回 `long`。

---

> [!question] 验证 7（换场景）
> 列表 `List<String> fruits = List.of("apple", "banana", "cherry", "date", "elderberry", "fig");`
>
> 1. 用 Stream 取出前 3 个并打印。
> 2. 用 Stream 跳过前 4 个，打印剩下的。
> 3. 用 Stream 统计名字长度大于 5 的有几个。

> [!success]- 验证 7 答案与解析
> **答案**：
> 1. `fruits.stream().limit(3).forEach(System.out::println);` → `apple`、`banana`、`cherry`
> 2. `fruits.stream().skip(4).forEach(System.out::println);` → `elderberry`、`fig`
> 3. `fruits.stream().filter(n -> n.length() > 5).count()` → `3`（banana、cherry、elderberry）
> **解析**：和原题一一对应——前几个用 `limit`，跳过用 `skip`，统计用 `filter` + `count`；都是用 Stream 链完成，不是 for 循环。
