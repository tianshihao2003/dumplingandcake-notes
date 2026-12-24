---
title: "Day02作业"
date: 2026-12-22
cover: false
---
## 一、单选题（20道）

**1. 下列关于面向对象思想的说法错误的是（C）**

A. 将现实事物抽象为程序中的对象

B. 通过属性描述事物特征，方法描述事物行为

C. 一个类中必须有属性和方法

D. 类是对象的模板，对象是类的实例

<!-- study-loop:grade q=Q01 attempt=1 date=2026-12-22 grade=通过 score=1/1 -->
> [!success] 批改：Q01 ｜ 通过 ｜ 1/1
> 选 C 正确。类可以只有属性、只有方法、甚至空类，所以「一个类中必须有属性和方法」错误；A、B、D 都是面向对象的基本说法。
> **依据**：[[06-面向对象-封装、继承、静态]]「面向对象基础」
<!-- /study-loop:grade -->


  

**2. 在Java中，创建对象使用的关键字是（B）**

A. class B. new C. static D. extends

<!-- study-loop:grade q=Q02 attempt=1 date=2026-12-22 grade=通过 score=1/1 -->
> [!success] 批改：Q02 ｜ 通过 ｜ 1/1
> 选 B 正确。`new` 关键字创建对象；`class` 定义类，`static` 修饰静态成员，`extends` 表示继承。
> **依据**：[[06-面向对象-封装、继承、静态]]「对象」
<!-- /study-loop:grade -->


  

**3. this关键字的作用描述正确的是（B）**

A. 调用父类成员 B. 调用本对象的成员属性和方法

C. 修饰静态变量 D. 实现类的继承

<!-- study-loop:grade q=Q03 attempt=1 date=2026-12-22 grade=通过 score=1/1 -->
> [!success] 批改：Q03 ｜ 通过 ｜ 1/1
> 选 B 正确。`this` 代表当前对象，用来访问本对象的成员属性和方法；访问父类成员用 `super`。
> **依据**：[[06-面向对象-封装、继承、静态]]「变量访问原则」
<!-- /study-loop:grade -->


  

**4. 面向对象三大特性不包含以下哪一项（D）**

A. 封装 B. 继承 C. 多态 D. 抽象

<!-- study-loop:grade q=Q04 attempt=1 date=2026-12-22 grade=通过 score=1/1 -->
> [!success] 批改：Q04 ｜ 通过 ｜ 1/1
> 选 D 正确。三大特性是封装、继承、多态；抽象不在其列（抽象类/抽象方法是另一概念）。
> **依据**：[[06-面向对象-封装、继承、静态]]「封装」
<!-- /study-loop:grade -->


  

**5. 封装中用于私有化成员变量的关键字是（B）**

A. public B. private C. protected D. static

<!-- study-loop:grade q=Q05 attempt=1 date=2026-12-22 grade=通过 score=1/1 -->
> [!success] 批改：Q05 ｜ 通过 ｜ 1/1
> 选 B 正确。`private` 私有化成员变量，再通过 getter/setter 对外访问。
> **依据**：[[06-面向对象-封装、继承、静态]]「封装 › 语法」
<!-- /study-loop:grade -->


  

**6. 关于封装的作用，下列说法错误的是（C）**

A. 隐藏类的内部细节 B. 可以在setter方法中做数据校验

C. 直接暴露成员变量供外界访问 D. 提高数据安全性

<!-- study-loop:grade q=Q06 attempt=1 date=2026-12-22 grade=通过 score=1/1 -->
> [!success] 批改：Q06 ｜ 通过 ｜ 1/1
> 选 C 正确。封装是隐藏内部细节、对外提供受控访问；「直接暴露成员变量」正是封装要避免的，A、B、D 都是封装的作用。
> **依据**：[[06-面向对象-封装、继承、静态]]「封装 › 核心思想」
<!-- /study-loop:grade -->


  

**7. 下列关于构造器的特点，说法错误的是（C）**

A. 方法名必须和类名一致 B. 没有返回值类型

C. 可以使用void修饰 D. 创建对象时自动执行

<!-- study-loop:grade q=Q07 attempt=1 date=2026-12-22 grade=通过 score=1/1 -->
> [!success] 批改：Q07 ｜ 通过 ｜ 1/1
> 选 C 正确。构造器没有返回值类型，连 `void` 也不能写；A、B、D 都是构造器的特点。
> **依据**：[[06-面向对象-封装、继承、静态]]「构造器 › 核心特点」
<!-- /study-loop:grade -->


  

**8. 当类中没有手动定义任何构造器时，Java会默认（B）**

A. 生成全参构造器 B. 生成无参构造器 C. 不生产构造器 D. 随机生成构造器

<!-- study-loop:grade q=Q08 attempt=1 date=2026-12-22 grade=通过 score=1/1 -->
> [!success] 批改：Q08 ｜ 通过 ｜ 1/1
> 选 B 正确。没有手写构造器时编译器自动补一个无参构造器；一旦手写任一构造器，默认无参构造器就不再生成了。
> **依据**：[[06-面向对象-封装、继承、静态]]「构造器 › 核心特点」
<!-- /study-loop:grade -->


  

**9. Java中实现类继承的关键字是（B）**

A. implements B. extends C. static D. super

<!-- study-loop:grade q=Q09 attempt=1 date=2026-12-22 grade=通过 score=1/1 -->
> [!success] 批改：Q09 ｜ 通过 ｜ 1/1
> 选 B 正确。`extends` 实现类的继承；`implements` 用于接口。
> **依据**：[[06-面向对象-封装、继承、静态]]「继承 › 介绍」
<!-- /study-loop:grade -->


  

**10. 关于Java继承的特点，说法正确的是（C）**

A. Java支持类的多继承 B. 不支持多层继承

C. 所有类默认直接或间接继承Object类 D. 父类私有成员可以被子类继承访问

<!-- study-loop:grade q=Q10 attempt=1 date=2026-12-22 grade=通过 score=1/1 -->
> [!success] 批改：Q10 ｜ 通过 ｜ 1/1
> 选 C 正确。Java 类单继承（A 错）、支持多层继承（B 错）、父类 private 成员子类不能直接访问（D 错）；Object 是所有类的顶层根类。
> **依据**：[[06-面向对象-封装、继承、静态]]「继承 › 介绍」「Object类型」
<!-- /study-loop:grade -->


  

**11. 子类无法访问父类中被哪个关键字修饰的成员（B）**

A. public B. private C. protected D. 默认权限

<!-- study-loop:grade q=Q11 attempt=1 date=2026-12-22 grade=通过 score=1/1 -->
> [!success] 批改：Q11 ｜ 通过 ｜ 1/1
> 选 B 正确。`private` 成员只在本类可见，子类不能直接访问，只能通过父类提供的公共 getter/setter 间接访问。
> **依据**：[[06-面向对象-封装、继承、静态]]「继承 › 介绍」
<!-- /study-loop:grade -->


  

**12. 方法重写的核心要求是（B）**

A. 方法名相同，参数列表不同 B. 方法名、参数列表必须完全一致

C. 返回值必须不同 D. 修饰符权限必须更小

<!-- study-loop:grade q=Q12 attempt=1 date=2026-12-22 grade=通过 score=1/1 -->
> [!success] 批改：Q12 ｜ 通过 ｜ 1/1
> 选 B 正确。重写的核心是方法名、参数列表完全一致；访问权限不能比父类更小，返回值类型需兼容（Java 5 起允许协变返回）。
> **依据**：[[06-面向对象-封装、继承、静态]]「方法重写」
<!-- /study-loop:grade -->


  

**13. 用于校验方法是否为合法重写的注解是（A）**

A. @Override B. @Test C. @SuppressWarnings D. @FunctionalInterface

<!-- study-loop:grade q=Q13 attempt=1 date=2026-12-22 grade=通过 score=1/1 -->
> [!success] 批改：Q13 ｜ 通过 ｜ 1/1
> 选 A 正确。`@Override` 让编译器校验是否构成合法重写，签名写错直接编译报错。
> **依据**：[[06-面向对象-封装、继承、静态]]「方法重写」
<!-- /study-loop:grade -->


  

**14. 访问父类成员的关键字是（B）**

A. this B. super C. static D. new

<!-- study-loop:grade q=Q14 attempt=1 date=2026-12-22 grade=通过 score=1/1 -->
> [!success] 批改：Q14 ｜ 通过 ｜ 1/1
> 选 B 正确。`super` 访问父类成员/父类构造器；`this` 访问本对象成员。
> **依据**：[[06-面向对象-封装、继承、静态]]「变量访问原则」「子类构造器」
<!-- /study-loop:grade -->


  

**15. 子类构造器执行时，默认最先执行的代码是（B）**

A. 子类自身代码 B. super() C. this() D. 静态代码块

<!-- study-loop:grade q=Q15 attempt=1 date=2026-12-22 grade=通过 score=1/1 -->
> [!success] 批改：Q15 ｜ 通过 ｜ 1/1
> 选 B 正确。子类构造器第一行默认隐含执行 `super()`；若手写 `this(...)` 则先调用本类其他构造器。
> **依据**：[[06-面向对象-封装、继承、静态]]「子类构造器」
<!-- /study-loop:grade -->


  

**16. 被static修饰的成员特点说法正确的是（B）**

A. 属于对象 B. 属于类，被所有对象共享

C. 必须通过对象调用 D. 类加载后不会初始化

<!-- study-loop:grade q=Q16 attempt=1 date=2026-12-22 grade=通过 score=1/1 -->
> [!success] 批改：Q16 ｜ 通过 ｜ 1/1
> 选 B 正确。static 成员属于类、被所有对象共享，可用类名直接调用，随类加载而加载。
> **依据**：[[06-面向对象-封装、继承、静态]]「静态 › 修饰成员变量」
<!-- /study-loop:grade -->


  

**17. 关于静态方法的访问规则，说法正确的是（B）**

A. 静态方法可以直接访问实例变量 B. 静态方法可以直接访问静态变量

C. 实例方法不能访问静态成员 D. 静态方法必须通过对象调用

<!-- study-loop:grade q=Q17 attempt=1 date=2026-12-22 grade=通过 score=1/1 -->
> [!success] 批改：Q17 ｜ 通过 ｜ 1/1
> 选 B 正确。静态方法只能直接访问静态成员；实例方法两者都能访问（C 错）；访问实例成员必须先创建对象。
> **依据**：[[06-面向对象-封装、继承、静态]]「静态 › 访问规则」
<!-- /study-loop:grade -->


  

**18. 工具类的设计规范错误的是（C）**

A. 方法全部用static修饰 B. 构造器私有化

C. 必须提供实例方法 D. 类名见名知意，常用XXXUtil

<!-- study-loop:grade q=Q18 attempt=1 date=2026-12-22 grade=通过 score=1/1 -->
> [!success] 批改：Q18 ｜ 通过 ｜ 1/1
> 选 C 正确。工具类只提供 static 方法、构造器私有化防止 `new`，「必须提供实例方法」错误。
> **依据**：[[06-面向对象-封装、继承、静态]]「静态 › 工具类」
<!-- /study-loop:grade -->


  

**19. Scanner类中用于接收整数输入的方法是（B）**

A. next() B. nextInt() C. nextDouble() D. nextLine()

<!-- study-loop:grade q=Q19 attempt=1 date=2026-12-22 grade=通过 score=1/1 -->
> [!success] 批改：Q19 ｜ 通过 ｜ 1/1
> 选 B 正确。`nextInt()` 读取整数；`next()`/`nextLine()` 读字符串，`nextDouble()` 读小数。
> **依据**：[[05-键盘录入]]
<!-- /study-loop:grade -->


  

**20. 变量访问就近原则的优先级顺序正确的是（A）**

A. 子类局部→子类成员→父类成员 B. 父类成员→子类成员→子类局部

C. 子类成员→子类局部→父类成员 D. 子类局部→父类成员→子类成员

<!-- study-loop:grade q=Q20 attempt=1 date=2026-12-22 grade=通过 score=1/1 -->
> [!success] 批改：Q20 ｜ 通过 ｜ 1/1
> 选 A 正确。变量访问遵循就近原则：子类局部 → 子类成员 → 父类成员；想强制访问父类成员才用 `super`。
> **依据**：[[06-面向对象-封装、继承、静态]]「变量访问原则」
<!-- /study-loop:grade -->


  

## 二、编程题（6道）

**1.** **面向对象**

需求：定义Person类，私有属性：姓名、年龄、性别，提供getter/setter方法，在setter中校验：年龄0-150、性别不能为空，创建对象赋值并输出所有属性。

<!-- study-loop:grade q=Q21 attempt=1 date=2026-12-22 grade=部分通过 score=3/4 -->
> [!warning] 批改：Q21 ｜ 部分通过 ｜ 3/4
> | 维度 | 得分 | 依据 |
> |---|---|---|
> | 可运行 | 1/1 | `javac` 编译通过，`java` 运行退出码 0 |
> | 验收标准 | 1/2 | 私有属性、getter/setter、创建对象赋值输出都做到了；但年龄写成 `age>0&&age<150`，把 0 和 150 两个边界排除在外（实测 `setAge(150)` 后年龄仍是 0）；「性别不能为空」在 `setSex` 里没有校验（实测 `setSex(null)`、`setSex("")` 都直接写入） |
> | 输出证据 | 1/1 | 本机 JDK 21 代跑 `PersonTest` 输出 `张三 / 18 / 男`，与预期一致 |
> **亮点**：`private` 封装 + getter/setter 结构完整，`this` 使用正确。
> **缺口**：需求点名的两条校验——年龄 0–150（含两端）、性别非空——一条边界写错、一条漏写；多写的 `setName` 非空校验不算错，但不是题目要求。
> **最小修正**：`if (age >= 0 && age <= 150)`；`setSex` 加 `if (sex != null && !sex.isEmpty())`。
> **错因分类**：边界遗漏、审题遗漏
> **依据**：[[06-面向对象-封装、继承、静态]]「封装」
> **下一步**：按最小修正改完，用年龄 0、150、-1、151 和空性别各测一次，再进入下一题。
<!-- /study-loop:grade -->


**2.** **构造器应用**

需求：定义Book类，私有属性：书名、价格，提供无参、全参构造器，提供getter/setter，创建对象分别用无参、全参构造赋值并输出信息

<!-- study-loop:grade q=Q22 attempt=1 date=2026-12-22 grade=通过 score=4/4 -->
> [!success] 批改：Q22 ｜ 通过 ｜ 4/4
> | 维度 | 得分 | 依据 |
> |---|---|---|
> | 可运行 | 1/1 | `javac` 编译通过，`java` 运行退出码 0 |
> | 验收标准 | 2/2 | Book 私有属性 `name`/`price`，无参 + 全参构造器，getter/setter 齐全；`BookTest` 分别用全参构造、无参构造 + setter 各建一个对象并全部输出 |
> | 输出证据 | 1/1 | 本机 JDK 21 代跑 `BookTest` 输出 `Java程序设计 / 100 / Java程序设计 / 100`，与预期一致 |
> **亮点**：两种构造方式对比清晰，`this.name = name` 写法规范。
> **备注（不计分）**：`price` 用 `int` 对整数价格够用，若要表示 39.9 这类小数建议改 `double`；类名 `Book`、测试类 `BookTest` 符合大驼峰。
> **错因分类**：无
> **依据**：[[06-面向对象-封装、继承、静态]]「构造器」
> **下一步**：进入下一题。
<!-- /study-loop:grade -->


**3. 继承案例**

需求：定义父类Animal（属性：名字、年龄），子类Cat（独有属性：毛色）、子类Dog（独有属性：品种），子类继承父类，创建对象赋值并输出所有属性。

<!-- study-loop:grade q=Q23 attempt=1 date=2026-12-22 grade=通过 score=4/4 -->
> [!success] 批改：Q23 ｜ 通过 ｜ 4/4
> | 维度 | 得分 | 依据 |
> |---|---|---|
> | 可运行 | 1/1 | `javac` 编译通过，`java` 运行退出码 0 |
> | 验收标准 | 2/2 | Animal 有 `name`/`age`；Cat、Dog 用 `extends` 继承 Animal 并分别新增 `color`/`variety`；`AnimalText` 为 Cat、Dog 各赋值并输出全部属性 |
> | 输出证据 | 1/1 | 本机 JDK 21 代跑 `AnimalText` 输出 `小白 / 1 / 黄色 / 小黑 / 1 / 金毛`，与预期一致 |
> **亮点**：继承结构干净，子类复用了父类属性。
> **备注（不计分）**：父类属性用的是包级默认权限，子类直接访问；若想体现封装可改 `private` + getter/setter 或构造器赋值；测试类名 `AnimalText` 疑为 `AnimalTest` 笔误，首字母大小写不影响运行。
> **错因分类**：无
> **依据**：[[06-面向对象-封装、继承、静态]]「继承 › 介绍」
> **下一步**：进入下一题。
<!-- /study-loop:grade -->


**4：方法重写**

需求：定义父类Phone，方法：call()（输出“普通手机打电话”），子类SmartPhone重写call方法，输出“智能手机高清通话打电话”，测试调用重写后的方法。

<!-- study-loop:grade q=Q24 attempt=1 date=2026-12-22 grade=通过 score=4/4 -->
> [!success] 批改：Q24 ｜ 通过 ｜ 4/4
> | 维度 | 得分 | 依据 |
> |---|---|---|
> | 可运行 | 1/1 | `javac` 编译通过，`java` 运行退出码 0 |
> | 验收标准 | 2/2 | `Phone.call()` 输出「普通手机打电话」；`SmartPhone` 继承 `Phone` 并重写 `call()` 输出「智能手机高清通话打电话」；`PhoneTest` 调用重写后的方法 |
> | 输出证据 | 1/1 | 本机 JDK 21 代跑 `PhoneTest` 输出 `智能手机高清通话打电话`，与预期一致 |
> **亮点**：方法名与参数完全一致，重写生效。
> **备注（不计分）**：建议在 `SmartPhone.call()` 上加 `@Override`，签名写错时编译器会立即报错；测试时也可写 `Phone p = new SmartPhone(); p.call();` 体会多态。
> **错因分类**：无
> **依据**：[[06-面向对象-封装、继承、静态]]「方法重写」
> **下一步**：进入下一题。
<!-- /study-loop:grade -->


**5：子类构造器调用父类构造器**

需求：父类User（私有属性：账号、密码，全参构造），子类VipUser（独有属性：vip等级，全参构造），子类构造器通过super调用父类全参构造，重写toString输出所有信息

<!-- study-loop:grade q=Q25 attempt=1 date=2026-12-22 grade=通过 score=4/4 -->
> [!success] 批改：Q25 ｜ 通过 ｜ 4/4
> | 维度 | 得分 | 依据 |
> |---|---|---|
> | 可运行 | 1/1 | `javac` 编译通过，`java` 运行退出码 0 |
> | 验收标准 | 2/2 | User 私有属性 + 全参构造；VipUser 独有 vip 等级 + 全参构造，第一行 `super(account, password)` 调用父类全参构造；`VipUser.toString()` 通过 `super.toString()` 输出账号、密码和 vip 等级 |
> | 输出证据 | 1/1 | 本机 JDK 21 代跑 `UserTest` 输出 `VipUser{VipLevel=1, User{Account=1001, Password='123456'}}`，信息完整 |
> **亮点**：子类 `toString` 复用 `super.toString()`，避免重复拼父类字段。
> **备注（不计分）**：Java 字段名建议小驼峰 `account`/`password`/`vipLevel`；构造器里建议写 `this.account = account;`；`toString` 明文输出密码是题目要求，真实项目应打码。
> **错因分类**：无
> **依据**：[[06-面向对象-封装、继承、静态]]「子类构造器」「Object类型」
> **下一步**：进入下一题。
<!-- /study-loop:grade -->
