---
type: 参考答案
主题: Java
模块: Day02
date: 2026-12-22
cover: false
title: "Day02作业-参考答案"
---

# Day02作业 参考答案

> 对应题目：[[Day02作业]]。选择题给正确项和干扰项诊断；编程题给评分要点，参考代码已在本机 JDK 21 编译运行验证。

## 一、单选题

### Q01.
- **答案：C**
- 解析：类可以只有属性、只有方法、甚至空类，所以「一个类中必须有属性和方法」错误；A、B、D 都是面向对象的基本说法。
- 依据：[[06-面向对象-封装、继承、静态]]「面向对象基础」

### Q02.
- **答案：B**
- 解析：`new` 关键字创建对象；`class` 定义类，`static` 修饰静态成员，`extends` 表示继承。
- 依据：[[06-面向对象-封装、继承、静态]]「对象」

### Q03.
- **答案：B**
- 解析：`this` 代表当前对象，用来访问本对象的成员属性和方法；访问父类成员用 `super`。
- 依据：[[06-面向对象-封装、继承、静态]]「变量访问原则」

### Q04.
- **答案：D**
- 解析：三大特性是封装、继承、多态；抽象不是（抽象类/抽象方法是另一个概念）。
- 依据：[[06-面向对象-封装、继承、静态]]「封装」

### Q05.
- **答案：B**
- 解析：`private` 私有化成员变量，再从 getter/setter 对外访问。
- 依据：[[06-面向对象-封装、继承、静态]]「封装 › 语法」

### Q06.
- **答案：C**
- 解析：封装是隐藏内部细节、对外提供受控访问，「直接暴露成员变量」正是封装要避免的；A、B、D 都是封装的作用。
- 依据：[[06-面向对象-封装、继承、静态]]「封装 › 核心思想」

### Q07.
- **答案：C**
- 解析：构造器没有返回值类型，连 `void` 也不能写；A、B、D 都是构造器的特点。
- 依据：[[06-面向对象-封装、继承、静态]]「构造器 › 核心特点」

### Q08.
- **答案：B**
- 解析：没有手写构造器时编译器自动补一个无参构造器；手写了任一构造器后，默认无参构造器就不再生成了。
- 依据：[[06-面向对象-封装、继承、静态]]「构造器 › 核心特点」

### Q09.
- **答案：B**
- 解析：`extends` 实现类的继承；`implements` 用于接口。
- 依据：[[06-面向对象-封装、继承、静态]]「继承 › 介绍」

### Q10.
- **答案：C**
- 解析：Java 类单继承（A 错）；支持多层继承（B 错）；父类 private 成员子类不能直接访问（D 错）；Object 是所有类的顶层父类。
- 依据：[[06-面向对象-封装、继承、静态]]「继承 › 介绍」「Object类型」

### Q11.
- **答案：B**
- 解析：`private` 成员只在本类内可见，子类不能直接访问；可借助父类提供的公共 getter/setter 间接访问。
- 依据：[[06-面向对象-封装、继承、静态]]「继承 › 介绍」

### Q12.
- **答案：B**
- 解析：重写的核心是方法名、参数列表完全一致；访问权限不能比父类更小，返回值类型需兼容（Java 5 起允许协变返回类型）。
- 依据：[[06-面向对象-封装、继承、静态]]「方法重写」

### Q13.
- **答案：A**
- 解析：`@Override` 让编译器校验方法是否构成合法重写，签名写错会直接编译报错。
- 依据：[[06-面向对象-封装、继承、静态]]「方法重写」

### Q14.
- **答案：B**
- 解析：`super` 访问父类成员/父类构造器；`this` 访问本对象成员。
- 依据：[[06-面向对象-封装、继承、静态]]「变量访问原则」「子类构造器」

### Q15.
- **答案：B**
- 解析：子类构造器第一行默认隐含执行 `super()`；若手写 `this(...)` 则先调用本类其他构造器。
- 依据：[[06-面向对象-封装、继承、静态]]「子类构造器」

### Q16.
- **答案：B**
- 解析：static 成员属于类、被所有对象共享，可用类名直接调用，随类加载而加载。
- 依据：[[06-面向对象-封装、继承、静态]]「静态 › 修饰成员变量」

### Q17.
- **答案：B**
- 解析：静态方法只能直接访问静态成员；要访问实例成员必须先创建对象。实例方法可以访问静态成员（C 错）。
- 依据：[[06-面向对象-封装、继承、静态]]「静态 › 访问规则」

### Q18.
- **答案：C**
- 解析：工具类只提供 static 方法、构造器私有化防止 `new`，「必须提供实例方法」错误。
- 依据：[[06-面向对象-封装、继承、静态]]「静态 › 工具类」

### Q19.
- **答案：B**
- 解析：`nextInt()` 读取整数；`next()`/`nextLine()` 读字符串，`nextDouble()` 读小数。
- 依据：[[05-键盘录入]]

### Q20.
- **答案：A**
- 解析：变量访问遵循就近原则：子类局部 → 子类成员 → 父类成员；想越过就近查找时用 `super` 强制访问父类成员。
- 依据：[[06-面向对象-封装、继承、静态]]「变量访问原则」

## 二、编程题

### Q21. 面向对象 Person
- **评分要点**：私有属性 name/age/sex；getter/setter 齐全；`setAge` 校验 `0 <= age <= 150`（含两端）；`setSex` 校验非空（null 与 `""` 都拒绝）；创建对象赋值并输出。
```java
package cn.tsh520.day02ref;

public class Person {
    private String name;
    private int age;
    private String sex;

    public String getName() { return name; }
    public void setName(String name) { this.name = name; }

    public int getAge() { return age; }
    public void setAge(int age) {
        if (age >= 0 && age <= 150) {
            this.age = age;
        }
    }

    public String getSex() { return sex; }
    public void setSex(String sex) {
        if (sex != null && !sex.isEmpty()) {
            this.sex = sex;
        }
    }
}
```
- 验证输出：`张三 18 男`；`setAge(150)` 后为 150、`setAge(0)` 后为 0、`setAge(-1)`/`setAge(151)` 被拒绝；`setSex("")` 后仍保留原值。

### Q22. 构造器应用 Book
- **评分要点**：私有属性 name、price；无参构造器 + 全参构造器；getter/setter；分别用全参构造、无参构造 + setter 创建对象并输出。
```java
package cn.tsh520.day02ref;

public class Book {
    private String name;
    private int price;

    public Book() {}

    public Book(String name, int price) {
        this.name = name;
        this.price = price;
    }

    public String getName() { return name; }
    public void setName(String name) { this.name = name; }
    public int getPrice() { return price; }
    public void setPrice(int price) { this.price = price; }
}
```
- 验证输出：全参构造 `Java程序设计 / 100`，无参构造 + setter `Java程序设计 / 100`。

### Q23. 继承案例 Animal / Cat / Dog
- **评分要点**：Animal 有 name、age；Cat、Dog 用 `extends` 继承 Animal，Cat 独有 color、Dog 独有 variety；创建对象赋值并输出所有属性。
```java
package cn.tsh520.day02ref;

public class Animal {
    private String name;
    private int age;

    public Animal(String name, int age) {
        this.name = name;
        this.age = age;
    }

    public String getName() { return name; }
    public int getAge() { return age; }
}
```
```java
public class Cat extends Animal {
    private String color;

    public Cat(String name, int age, String color) {
        super(name, age);
        this.color = color;
    }

    public String getColor() { return color; }
}
```
```java
public class Dog extends Animal {
    private String variety;

    public Dog(String name, int age, String variety) {
        super(name, age);
        this.variety = variety;
    }

    public String getVariety() { return variety; }
}
```
- 验证输出：`小白 1 黄色`、`小黑 1 金毛`（同包子类也可以像成员一样继承包级属性；封装写法见参考代码）。

### Q24. 方法重写 Phone / SmartPhone
- **评分要点**：Phone 定义 `call()` 输出「普通手机打电话」；SmartPhone 继承 Phone 并用 `@Override` 重写 `call()` 输出「智能手机高清通话打电话」；测试调用重写后的方法。
```java
package cn.tsh520.day02ref;

public class Phone {
    public void call() {
        System.out.println("普通手机打电话");
    }
}
```
```java
public class SmartPhone extends Phone {
    @Override
    public void call() {
        System.out.println("智能手机高清通话打电话");
    }
}
```
- 验证输出：`智能手机高清通话打电话`

### Q25. 子类构造器调用父类构造器 User / VipUser
- **评分要点**：User 私有属性 account、password + 全参构造；VipUser 私有属性 vipLevel + 全参构造，第一行 `super(account, password)`；重写 `toString()` 输出账号、密码、vip 等级。
```java
package cn.tsh520.day02ref;

public class User {
    private int account;
    private String password;

    public User(int account, String password) {
        this.account = account;
        this.password = password;
    }

    @Override
    public String toString() {
        return "User{account=" + account + ", password='" + password + "'}";
    }
}
```
```java
public class VipUser extends User {
    private int vipLevel;

    public VipUser(int account, String password, int vipLevel) {
        super(account, password);
        this.vipLevel = vipLevel;
    }

    @Override
    public String toString() {
        return "VipUser{vipLevel=" + vipLevel + ", " + super.toString() + "}";
    }
}
```
- 验证输出：`VipUser{vipLevel=1, User{account=1001, password='123456'}}`
