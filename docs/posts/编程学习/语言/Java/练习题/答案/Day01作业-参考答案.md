---
type: 参考答案
主题: Java
模块: Day01
date: 2026-12-21
cover: false
title: "Day01作业-参考答案"
---

# Day01作业 参考答案

> 对应题目：[[Day01作业]]。选择题给正确项和干扰项诊断；问答题给评分要点；编程题参考代码已在本机 JDK 21 编译运行验证。

## 一、单选题

### Q01.
- **答案：C**
- 解析：`JAVA_HOME` 只是给工具定位 JDK，命令行要能执行 `java` / `javac` 还必须把 JDK 的 `bin` 加入 `PATH`。A、B、D 均正确。
- 依据：JDK 环境变量配置（JAVA_HOME + PATH）

### Q02.
- **答案：D**
- 解析：局部变量必须先声明后使用；同一作用域不能同名；局部变量使用前必须赋值；变量类型确定后不能直接存其他类型，只能经转换。
- 依据：[[02-基础语法]]「变量」

### Q03.
- **答案：B**
- 解析：`String` 是引用类型（类）。8 种基本类型：`byte short int long float double char boolean`。
- 依据：[[02-基础语法]]「数据类型」

### Q04.
- **答案：B**
- 解析：整数相除向零取整，`10 / 3 = 3`；要小数需 `10.0 / 3`。
- 依据：[[02-基础语法]]「算术运算符」

### Q05.
- **答案：B**
- 解析：`&&` 左边 false 时右边不执行；`||` 左边 true 时右边不执行；`&`、`|` 不短路。
- 依据：[[02-基础语法]]「逻辑运算符」

### Q06.
- **答案：A**
- 解析：格式为 `变量 = 条件 ? 值1 : 值2;`。B 把 `?` 和 `:` 位置对调；C 丢了赋值且把 `:` 写成 `;`；D 把 `:` 写成 `;`。
- 依据：[[02-基础语法]]「三元运算符(三目运算符)」

### Q07.
- **答案：C**
- 解析：`if / else if / else` 自上而下匹配，命中一个后后续不再判断；`else` 不能单独使用；条件只要是 `boolean` 表达式即可。
- 依据：[[03-流程控制]]「if分支结构」

### Q08.
- **答案：C**（题干问「说法错误的」）
- 解析：`continue` 只结束本轮、进入下一轮，不会终止整个循环；终止整个循环的是 `break`。A、B、D 均为正确说法。
- 依据：[[03-流程控制]]「循环控制关键字」

### Q09.
- **答案：B**（题干问「说法错误的」）
- 解析：`void` 方法没有返回值，但可以写 `return;` 提前结束方法（不能 `return 值;`）。A、C、D 均为正确说法。
- 依据：JLS §14.17；[[04-方法]]「定义与调用」

### Q10.
- **答案：B**
- 解析：重载 = 方法名相同 + 参数列表不同（类型/数量/顺序）。A 仅返回值不同；C 方法名大小写不同；D 方法名不同。
- 依据：[[04-方法]]「方法的重载」

## 二、问答题

### Q11. 自动类型转换和强制类型转换的规则及强制转换的风险
- **评分要点**：
  1. 自动（隐式）：小转大，`byte/short/char → int → long → float → double`；`boolean` 不参与类型转换；`byte/short/char` 参与算术运算时先提升为 `int`。
  2. 强制（显式）：大转小，格式 `目标类型 变量 = (目标类型) 值;`。
  3. 风险：小数转整型直接截断小数（`(int) 3.9 == 3`）；范围溢出会回绕（`(byte) 200 == -56`）。
- 依据：[[02-基础语法]]「类型转换」

### Q12. while 循环与 for 循环的区别和适用场景
- **评分要点**：
  1. for：初始化、条件、迭代三段都写在 `()` 内；循环变量作用域仅在循环内；适合次数或范围明确的遍历。
  2. while：只有条件，初始化在循环外、更新在循环体内；先判条件再执行（可能一次都不执行）；适合次数不确定、由条件决定是否继续的场景。
  3. 两者可互相转换；for 更紧凑且变量作用域小，while 的条件更新更灵活。
- 依据：[[03-流程控制]]「循环结构」

### Q13. Java 方法的定义格式
- **评分要点**：
  1. 格式：`修饰符 返回值类型 方法名(参数类型 参数名1, 参数类型 参数名2, ...) { 方法体; return 返回值; }`
  2. 有返回值：`return 返回值;` 且类型与返回值类型一致；`void`：可省略 return，或用 `return;` 提前结束。
  3. 关键字拼写：`static`、`void`；方法不能嵌套定义。
- **示例**：
```java
public static int add(int a, int b) {
    return a + b;
}

public static void printSum(int a, int b) {
    System.out.println(a + b);
}
```
- 依据：[[04-方法]]「定义与调用」

## 三、编程题

### Q14. for 循环求 1~100 偶数和
- **评分要点**：循环覆盖 1~100；只累加偶数；输出 2550。
```java
package cn.itcast.HomeWork.Day01;

public class Homework1 {
    public static void main(String[] args) {
        int sum = 0;
        for (int i = 2; i <= 100; i += 2) {
            sum += i;
        }
        System.out.println("1~100所有偶数的和为：" + sum); // 2550
    }
}
```
- 验证输出：`1~100所有偶数的和为：2550`

### Q15. 成绩评级
- **评分要点**：先判越界（<0 或 >100）输出「分数输入错误」；`>=90` 优秀、`>=80` 良好、`>=60` 及格、其余不及格；边界含等号。
```java
package cn.itcast.HomeWork.Day01;

public class Homework2 {
    public static void main(String[] args) {
        int score = 85;
        if (score < 0 || score > 100) {
            System.out.println("分数输入错误");
        } else if (score >= 90) {
            System.out.println("优秀");
        } else if (score >= 80) {
            System.out.println("良好");
        } else if (score >= 60) {
            System.out.println("及格");
        } else {
            System.out.println("不及格");
        }
    }
}
```
- 验证：100→优秀，90→优秀，80→良好，60→及格，59→不及格，0→不及格，-1/101→分数输入错误

### Q16. 1~50 打印，3 的倍数跳过，40 结束
- **评分要点**：`continue` 跳过 3 的倍数；`break` 在 40 处结束循环；输出 1,2,4,5,7,8,…,37,38（共 26 个数，39 被跳过，40 及以后不打印）。
```java
package cn.itcast.HomeWork.Day01;

public class Homework3 {
    public static void main(String[] args) {
        for (int i = 1; i <= 50; i++) {
            if (i % 3 == 0) {
                continue;
            }
            if (i == 40) {
                break;
            }
            System.out.println(i);
        }
    }
}
```

### Q17. 返回三个整数的最小值
- **评分要点**：方法接收三个 `int`、返回 `int`；最小值相等时也要正确（如 `(5, 5, 10)` 返回 5）。
```java
package cn.itcast.HomeWork.Day01;

public class Homework4 {
    public static void main(String[] args) {
        System.out.println(getMin(100, 20, 30)); // 20
        System.out.println(getMin(5, 5, 10));    // 5
    }

    public static int getMin(int a, int b, int c) {
        int min = a;
        if (b < min) min = b;
        if (c < min) min = c;
        return min;
        // 或：return Math.min(Math.min(a, b), c);
    }
}
```

### Q18. 方法重载求和
- **评分要点**：同一类中三个同名方法 `add`，参数列表分别为 `(int, int)`、`(double, double)`、`(int, int, int)`；main 中分别调用并输出。
```java
package cn.itcast.HomeWork.Day01;

public class Homework5 {
    public static void main(String[] args) {
        System.out.println(add(1, 2));       // 3
        System.out.println(add(1.5, 2.5));   // 4.0
        System.out.println(add(1, 2, 3));    // 6
    }

    public static int add(int a, int b) {
        return a + b;
    }

    public static double add(double a, double b) {
        return a + b;
    }

    public static int add(int a, int b, int c) {
        return a + b + c;
    }
}
```
- 依据：[[04-方法]]「方法的重载」
