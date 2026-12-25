---
mindmap: true
icon: lucide:mindmap-tree
mindmap-theme: business
cover: false
date: 2026-12-24
title: "Java关键字思维导图"
---

````mindmap
---
mindmap-theme: "business"
mindmap-title: "Java关键字思维导图"
---
# Java 关键字

## 基本数据类型（8 个）

### byte —— 1 字节整数
```java
byte b = 10;
```

### short —— 2 字节整数
```java
short s = 100;
```

### int —— 4 字节整数，整型的默认类型
```java
int i = 100;
```

### long —— 8 字节整数
```java
long l = 100L;
```

### float —— 4 字节小数
```java
float f = 3.14F;
```

### double —— 8 字节小数，小数的默认类型
```java
double d = 3.14;
```

### char —— 2 字节字符
```java
char c = 'A';
```

### boolean —— 1 字节布尔
```java
boolean flag = true;
```

### void —— 无返回值
```java
public static void main(String[] args) {
}
```

## 访问权限修饰符

### public —— 公共，任意位置都可访问
```java
public class Person {
    public void say() {
    }
}
```

### protected —— 受保护，本包及其他包的子类可访问
%%w=339%%
```java
protected int age;
```

### private —— 私有，仅本类可访问
```java
private String name;
```

### default —— 默认权限（本包可见）；switch 兜底分支
%%w=345%%
```java
int age; // 不写修饰符 = 默认权限

interface A {
    default void run() { // JDK 8+ 接口默认方法
    }
}

switch (n) {
    default:
        语句;
}
```

## 类与对象

### class —— 定义类
```java
public class 类名 {
}
```

### new —— 创建对象，并调用构造器
```java
类名 对象名 = new 类名();
```

### this —— 代表当前对象，访问本类成员
```java
this.属性名;
this.方法名();
this(参数); // 构造器第一行，调用本类其他构造器
```

### super —— 访问父类成员 / 父类构造器
```java
super.属性名;
super.方法名();
super(参数); // 构造器第一行，调用父类构造器
```

### instanceof —— 判断对象是否属于某个类型
```java
if (p instanceof Student) {
    Student s = (Student) p;
}
```

## 继承与接口

### extends —— <mark style="background:#ffd43b99">继承</mark>父类
```java
public class 子类 extends 父类 {
}
```

### implements —— <mark style="background:#ffd43b99">实现</mark>接口
```java
public class 实现类 implements 接口1, 接口2 {
}
```

### interface —— <mark style="background:#ffd43b99">定义接口</mark>
```java
public interface 接口名 {
    // 常量默认 public static final
    // 方法默认 public abstract
}
```

### abstract —— <mark style="background:#ffd43b99">抽象</mark>类 / 抽象方法
```java
public abstract class 抽象类 {
    public abstract void 抽象方法(); // 没有方法体
}
```

### static —— 静态，属于类，类名直接访问
```java
static int count;
public static void 方法() {
}
类名.静态成员;
```

### final —— <mark style="background:#ffd43b99">最终</mark>：类不可继承、方法不可重写、变量只赋值一次
%%w=401%%
```java
final class A {
}
public final void m() {
}
final int MAX = 100;
```

### enum —— <mark style="background:#ffd43b99">枚举</mark>，固定取值集合
```java
enum 枚举名 {
    枚举项1, 枚举项2;
}
```

## 流程控制 —— 分支

### if —— 条件判断
```java
if (条件) {
} else if (条件) {
} else {
}
```

### else —— 与 if 搭配，条件不成立时执行
```java
if (条件) {
} else {
}
```

### switch —— 多值分支匹配
```java
switch (变量) {
    case 值1:
        语句;
        break;
    default:
        语句;
}
```

### case —— switch 的匹配项
```java
case 值1, 值2:
    语句;
    break;
```

### break —— 跳出并<mark style="background:#ffd43b99">结束所在</mark>的 switch / 循环
```java
break;
```

## 流程控制 —— 循环

### for —— 次数或范围明确时使用
```java
for (int i = 0; i < 10; i++) {
}
```

### while —— 次数不确定、由条件决定时使用
```java
while (条件) {
}
```

### do —— 先执行一次，再判断条件
```java
do {
} while (条件);
```

### continue —— 跳过<mark style="background:#ffd43b99">本轮</mark>，进入下一轮循环
```java
continue;
```

### return —— 结束方法 / 返回结果
```java
return 值;
return; // void 方法中提前结束
```

## 包与导入

### package —— 声明当前类所在的包
```java
package 包名;
```

### import —— 导入其他包中的类
```java
import java.util.Scanner;
```
````
