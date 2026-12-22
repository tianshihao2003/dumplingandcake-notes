---
title: "Day01作业"
date: 2026-12-21
cover: false
---
## 一、单选题（10道）

**1. 以下关于JDK的说法，错误的是（C）**

A. JDK是Java开发者工具包，开发Java程序必须安装JDK

B. JDK21是长期支持版本（LTS），适合企业开发使用

C. 配置Java环境变量只需配置JAVA_HOME即可

D. 可通过java -version命令验证JDK配置是否成功

<!-- study-loop:grade q=Q01 attempt=1 date=2026-12-21 grade=通过 score=1/1 -->
> [!success] 批改：Q01 ｜ 通过 ｜ 1/1
> 选 C 正确。只配 `JAVA_HOME` 不够：命令行要能执行 `java` / `javac`，还需要把 JDK 的 `bin` 目录加入 `PATH`（Windows 安装 JDK 21 时默认会加）。A、B、D 均为正确说法。
> **依据**：JDK 环境变量配置（JAVA_HOME + PATH）
<!-- /study-loop:grade -->

  

**2. 下列关于Java变量定义和使用的规则，正确的是（D）**

A. 变量可以先使用后声明

B. 同一个作用域中可以定义两个同名变量

C. 变量定义后可以不赋值直接使用

D. 变量类型确定后，无法存储其他类型数据

<!-- study-loop:grade q=Q02 attempt=1 date=2026-12-21 grade=通过 score=1/1 -->
> [!success] 批改：Q02 ｜ 通过 ｜ 1/1
> 选 D 正确。局部变量必须先声明后使用（A 错）、同一作用域不能重名（B 错）、局部变量使用前必须赋值（C 错）；类型确定后不能直接存别的类型数据，只能经类型转换（D 对）。
> **依据**：[[02-基础语法]]「变量」
<!-- /study-loop:grade -->

  

**3. 以下不属于Java基本数据类型的是（B）**

A. int

B. String

C. char

D. boolean

<!-- study-loop:grade q=Q03 attempt=1 date=2026-12-21 grade=通过 score=1/1 -->
> [!success] 批改：Q03 ｜ 通过 ｜ 1/1
> 选 B 正确。`String` 是引用类型（类），不是基本数据类型；8 种基本类型是 `byte short int long float double char boolean`。
> **依据**：[[02-基础语法]]「数据类型」
<!-- /study-loop:grade -->

  

**4. Java中两个整数10/3的运算结果是（B）**

A. 3.333

B. 3

C. 4

D. 3.0

<!-- study-loop:grade q=Q04 attempt=1 date=2026-12-21 grade=通过 score=1/1 -->
> [!success] 批改：Q04 ｜ 通过 ｜ 1/1
> 选 B 正确。两个整数相除是整数除法，结果向零取整，`10 / 3 = 3`；要得到小数须写成 `10.0 / 3`。
> **依据**：[[02-基础语法]]「算术运算符」
<!-- /study-loop:grade -->

  

**5. 下列关于短路逻辑运算符的说法正确的是（B）**

A. && 运算中，左边为false时，右边仍会执行

B. || 运算中，左边为true时，右边不会执行

C. & 是短路与运算符

D. | 是短路或运算符

<!-- study-loop:grade q=Q05 attempt=1 date=2026-12-21 grade=通过 score=1/1 -->
> [!success] 批改：Q05 ｜ 通过 ｜ 1/1
> 选 B 正确。`&&`：左边 false 时右边不执行（A 错）；`||`：左边 true 时右边不执行（B 对）；`&`、`|` 是非短路运算符（C、D 错）。
> **依据**：[[02-基础语法]]「逻辑运算符」
<!-- /study-loop:grade -->

  

**6. 三元运算符的语法格式正确的是（C）**

A. 变量 = 条件 ? 值1 : 值2;

B. 变量 = 条件 : 值1 ? 值2;

C. 条件 ? 值1 ; 值2

D. 变量 = 条件 ? 值1 ; 值2

<!-- study-loop:grade q=Q06 attempt=1 date=2026-12-21 grade=未通过 score=0/1 -->
> [!failure] 批改：Q06 ｜ 未通过 ｜ 0/1
> - 正确答案：A。三元运算符格式是 `变量 = 条件 ? 值1 : 值2;`。
> - 你选 C「条件 ? 值1 ; 值2」：把冒号 `:` 写成了分号 `;`，而且没有把结果赋值给变量，语法不成立。
> - 干扰项诊断：B 把 `?` 和 `:` 的位置对调了；D 同样把 `:` 写成了 `;`；只有 A 是完整正确格式。
> - **错因分类**：语法API / 概念混淆
> - **最小修正**：记住「条件 ? 真值 : 假值，整个表达式赋给变量」。
> - **依据**：[[02-基础语法]]「三元运算符(三目运算符)」
> - **下一步**：重看 [[02-基础语法]]「三元运算符」，把 Q06 重做一遍。
<!-- /study-loop:grade -->

  

**7. 下列关于if-else分支结构的执行规则，说法正确的是（C）**

A. 多分支else if结构中，多个条件可以同时成立并执行

B. else语句可以单独脱离if使用

C. 多分支结构匹配到满足条件的分支后，不再执行后续判断

D. if条件括号内只能写等式判断

<!-- study-loop:grade q=Q07 attempt=1 date=2026-12-21 grade=通过 score=1/1 -->
> [!success] 批改：Q07 ｜ 通过 ｜ 1/1
> 选 C 正确。`if / else if / else` 自上而下匹配，命中一个分支后其余不再判断；`else` 必须跟在 `if` 后面（B 错）；括号里只要是结果为 `boolean` 的表达式都行（D 错）。
> **依据**：[[03-流程控制]]「if分支结构」
<!-- /study-loop:grade -->

  

**8. 关于break和continue关键字，说法错误的是（A）**

A. break用于结束当前循环

B. continue用于结束本轮循环，进入下一轮

C. continue会终止整个循环

D. 二者均可用于for、while、do-while循环

<!-- study-loop:grade q=Q08 attempt=1 date=2026-12-21 grade=未通过 score=0/1 -->
> [!failure] 批改：Q08 ｜ 未通过 ｜ 0/1
> - 正确答案：C。题干问的是「说法错误」的：`continue` 只结束本轮、进入下一轮，**不会终止整个循环**，所以 C 错。
> - 你选 A「break用于结束当前循环」——这本身是正确说法，不符合题干「错误的是」。
> - 干扰项诊断：B、D 也都是正确说法；终止整个循环的是 `break`，不是 `continue`。
> - **错因分类**：概念混淆（break / continue 作用 + 反向题干）
> - **最小修正**：`break` = 跳出并结束当前循环；`continue` = 跳过本轮、直接进入下一轮。
> - **依据**：[[03-流程控制]]「循环控制关键字」
> - **下一步**：重做 Q08，先圈出题干里的「错误的是」再逐项判断。
<!-- /study-loop:grade -->

  

**9. 关于Java方法的定义和使用，说法错误的是（C）**

A. 方法可以实现代码复用，简化代码结构

B. void类型方法无返回值，不能使用return关键字

C. 方法与方法之间是平级关系，不能嵌套定义

D. 方法不调用不会执行，main方法由JVM自动调用

<!-- study-loop:grade q=Q09 attempt=1 date=2026-12-21 grade=未通过 score=0/1 -->
> [!failure] 批改：Q09 ｜ 未通过 ｜ 0/1
> - 正确答案：B。题干问「说法错误」的：`void` 方法没有返回值，但**可以写 `return;`** 提前结束方法（只是不能 `return 值;`），所以 B 的说法错误。
> - 你选 C「方法与方法之间是平级关系，不能嵌套定义」——Java 中方法不能定义在另一个方法内部，这个说法是正确的，不符合题干。
> - 干扰项诊断：A、D 均为正确说法；B 是经典文字陷阱：「无返回值」≠「不能用 return」。
> - **错因分类**：概念混淆 / 审题遗漏
> - **最小修正**：记住 `void` 方法里 `return;` 合法，作用只是提前结束方法。
> - **依据**：Java 语言规范 JLS §14.17（return 语句）；[[04-方法]]「定义与调用」
> - **下一步**：重做 Q09。
<!-- /study-loop:grade -->

  

**10. 下列方法组合中，属于方法重载的是（B）**

A. public static void test(int a) 和 public static int test(int a)

B. public static void add(int a,int b) 和 public static void add(int a)

C. public static void show(double a) 和 public static void Show(double a)

D. public static void calc(int a) 和 public static void add(int a)

<!-- study-loop:grade q=Q10 attempt=1 date=2026-12-21 grade=通过 score=1/1 -->
> [!success] 批改：Q10 ｜ 通过 ｜ 1/1
> 选 B 正确。重载要求「方法名相同 + 参数列表不同（类型/数量/顺序）」；B 参数个数不同，是重载。A 只有返回值类型不同、C 方法名大小写不同、D 方法名不同，都不是重载。
> **依据**：[[04-方法]]「方法的重载」
<!-- /study-loop:grade -->

## 二、问答题（3道）

1. 简述Java中自动类型转换和强制类型转换的规则，并说明强制类型转换的风险
	- 自动类型转换是运算的时候小类型自动转大类型
	- 强制类型转换是大类型转小类型，存在数据丢失的风险

<!-- study-loop:grade q=Q11 attempt=1 date=2026-12-21 grade=C score=4/8 -->
> [!warning] 批改：Q11 ｜ C 待补 ｜ 4/8
> | 维度 | 得分 | 依据 |
> |---|---|---|
> | 问题理解 | 2/2 | 你写了「小类型自动转大类型」「大类型转小类型，存在数据丢失的风险」，方向和风险点都抓到了 |
> | 思路与步骤 | 1/3 | 只给了结论，没写转换方向链、强制转换的语法 `(目标类型) 变量`、boolean 不参与类型转换 |
> | 方法选择与理由 | 1/2 | 没有举例或对比（如 `(int) 3.9` 截断、`(byte) 200` 溢出） |
> | 边界与验证 | 0/1 | 未覆盖：没有示例或边界说明 |
> **亮点**：两句话把自动 / 强制的方向和「数据丢失」风险说准了。
> **缺口**：规则不完整——缺方向链 `byte/short/char → int → long → float → double`、`byte/short/char` 参与运算会先提升为 `int`、强制转换格式 `(目标类型) 值`，以及风险的具体表现（小数截断、范围溢出回绕）。
> **最小修正**：补一句格式 `目标类型 变量 = (目标类型) 值;`，并各配一个例子：`int i = (int) 3.9; // 3`、`byte b = (byte) 200; // -56`。
> **错因分类**：表达不清、验证缺失
> **依据**：[[02-基础语法]]「类型转换」
> **下一步**：对照 [[02-基础语法]]「自动类型转换」「强制类型转换」，把答案补成 3 条规则 + 2 个例子。
<!-- /study-loop:grade -->
2. 简述while循环、for循环二者的区别和适用场景
	- while适合不确定循环次数的场景
	- for适合范围筛选的场景
	- 区别while代码体内更改结束条件，for是条件（）里面更改

<!-- study-loop:grade q=Q12 attempt=1 date=2026-12-21 grade=B score=5/8 -->
> [!warning] 批改：Q12 ｜ B 合格 ｜ 5/8
> | 维度 | 得分 | 依据 |
> |---|---|---|
> | 问题理解 | 2/2 | 你写了「while适合不确定循环次数」「for适合范围筛选」「while代码体内更改结束条件，for是条件（）里面更改」，区别和适用场景两部分都覆盖了 |
> | 思路与步骤 | 2/3 | 条件更新位置的区别说对了；漏了初始化位置、for 循环变量的作用域只在循环内；「范围筛选」更准确的说法是「次数/范围明确时的遍历」 |
> | 方法选择与理由 | 1/2 | 给了场景，但没说为什么，也没提两者可以互相转换 |
> | 边界与验证 | 0/1 | 未覆盖：没有例子 |
> **亮点**：抓住了「结束条件在哪里更新」这个核心区别。
> **缺口**：for 的「初始化; 条件; 迭代」三段式和变量作用域没提；适用场景只给结论没给理由。
> **最小修正**：写成对比——for：<mark style="background:#d3f8b6">初始化/条件/迭代都写在 `()` 内</mark>，适合次数或范围明确；while：<mark style="background:#d3f8b6">初始化在循环外、更新在循环体内，</mark>适合次数不确定、由条件决定是否继续。
> **错因分类**：表达不清
> **依据**：[[03-流程控制]]「for循环」「while循环」
> **下一步**：看 [[03-流程控制]]「循环结构」，给两种循环各补一个贴切的场景例子。
<!-- /study-loop:grade -->
3. 简述Java方法的定义格式
	public statec viod main()
	{代码体}

<!-- study-loop:grade q=Q13 attempt=1 date=2026-12-21 grade=C score=3/8 -->
> [!warning] 批改：Q13 ｜ C 待补 ｜ 3/8
> | 维度 | 得分 | 依据 |
> |---|---|---|
> | 问题理解 | 1/2 | 你写了「public statec viod main() {代码体}」，知道要答「<mark style="background:#d3f8b6">修饰符 + 返回值 + 方法名 + 方法体」</mark>的骨架，但漏了参数列表和 return，方法名写成了 main（那是入口方法名，不是通用格式） |
> | 思路与步骤 | 2/3 | 骨架顺序基本对；缺参数列表 `(参数类型 参数名, ...)`、返回值与 return 的对应；void 可省略 <mark style="background:#d3f8b6">return</mark> 或用 `return;` 提前结束 |
> | 方法选择与理由 | 0/2 | 未覆盖：没有说明各部分含义，也<mark style="background:#d3f8b6">没区分有返回值 / void</mark> |
> | 边界与验证 | 0/1 | 未覆盖：没有示例 |
> **亮点**：抓住了定义格式的大致结构。
> **缺口**：两个关键字拼错——`statec` 应为 `static`、`viod` 应为 `void`，这段代码无法编译；还缺参数列表。
> **最小修正**：背下格式 `修饰符 返回值类型 方法名(参数类型 参数名, ...) { 方法体; return 返回值; }`，并记牢 `static`、`void` 的拼写。
> **错因分类**：语法API
> **依据**：[[04-方法]]「定义与调用」
> **下一步**：在 IDEA 里手敲 `public static int add(int a, int b) { return a + b; }`，确认能编译通过。
<!-- /study-loop:grade -->

## 三、编程题（5道）

**要求：代码规范、注释清晰、可直接运行**

1. 基础编程：使用for循环遍历1~100，计算所有偶数的和，并在控制台输出最终结果

**我的代码（demo1.java）**

```java
package cn.itcast.HomeWork.Day01;
// 基础编程：使用for循环遍历1~100，计算所有偶数的和，并在控制台输出最终结果
public class demo1 {
    public static void main(String[] args) {
        int sum = 0;
        for (int i = 1; i <= 100; i++) {
                if (i%2==0){
                    sum += i;
                }
        }
        System.out.println("1~100所有偶数的和为："+sum);
    }
}
```

<!-- study-loop:grade q=Q14 attempt=1 date=2026-12-21 grade=通过 score=4/4 -->
> [!success] 批改：Q14 ｜ 通过 ｜ 4/4
> | 维度 | 得分 | 依据 |
> |---|---|---|
> | 可运行 | 1/1 | `javac` 编译通过，`java` 运行退出码 0 |
> | 验收标准 | 2/2 | for 循环遍历 1~100，`i % 2 == 0` 只累加偶数，`sum` 定义在循环外，并输出最终结果 |
> | 输出证据 | 1/1 | 本机 JDK 21 代跑输出 `1~100所有偶数的和为：2550`，与 2+4+…+100=2550 的预期一致 |
> **亮点**：累加器初始化位置正确，判断条件准确。
> **备注（不计分）**：类名 `demo1` 首字母小写，Java 类名建议用大驼峰（如 `Homework1`）；循环也可以简化成 `for (int i = 2; i <= 100; i += 2)`。
> **错因分类**：无
> **依据**：[[03-流程控制]]「for循环」
> **下一步**：进入下一题。
<!-- /study-loop:grade -->

2. 分支练习：定义一个学生分数（0-100），使用if-else if分支实现成绩评级：90-100优秀、80-89良好、60-79及格、0-59不及格，分数超出范围提示“分数输入错误”

**我的代码（demo02.java）**

```java
package cn.itcast.HomeWork.Day01;
/*
分支练习：定义一个学生分数（0-100），使用if-else if分支实现成绩评级：90-100优秀、
80-89良好、60-79及格、0-59不及格，分数超出范围提示“分数输入错误”
* */
public class demo02 {
    public static void main(String[] args) {
        int score = 85;
        if(score>100||score<0){
            System.out.println("分数输入错误");
        }else if(score>=90){
            System.out.println("优秀");
        }else if(score>=80){
            System.out.println("良好");
        }else if(score>=60){
            System.out.println("及格");
        }else{
            System.out.println("不及格");
        }
    }
}
```

<!-- study-loop:grade q=Q15 attempt=1 date=2026-12-21 grade=通过 score=4/4 -->
> [!success] 批改：Q15 ｜ 通过 ｜ 4/4
> | 维度 | 得分 | 依据 |
> |---|---|---|
> | 可运行 | 1/1 | `javac` 编译通过，`java` 运行退出码 0 |
> | 验收标准 | 2/2 | 先判 `score > 100 || score < 0` 输出「分数输入错误」；再按 `>=90 / >=80 / >=60 / else` 四档评级，边界含等号，0 分与 59 分落入「不及格」 |
> | 输出证据 | 1/1 | 代跑 `score = 85` 输出「良好」；按逻辑核对 100/90/80/60/59/0/-1/101 均正确 |
> **亮点**：越界检查放在最前面，后面用 `>=` 链式判断，不会出现区间空洞或重叠。
> **备注（不计分）**：题干要求「定义一个分数」，写死 `85` 符合要求；想更通用可改用 `Scanner`（见 [[05-键盘录入]]）。
> **错因分类**：无
> **依据**：[[03-流程控制]]「if分支结构」
> **下一步**：进入下一题。
<!-- /study-loop:grade -->

3. 循环跳转编程：使用for循环打印1~50之间的所有数字，遇到3的倍数跳过不打印，遇到40直接结束循环，熟练运用continue、break关键字

**我的代码（demo3.java）**

```java
package cn.itcast.HomeWork.Day01;
/*
循环跳转编程：使用for循环打印1~50之间的所有数字，
遇到3的倍数跳过不打印，遇到40直接结束循环，熟练运用continue、break关键字
* */

public class demo3 {
    public static void main(String[] args) {

        for (int i = 1; i < 51; i++) {
            if (i % 3 == 0) {
                continue;
            } else if (i == 40) {
                break;
            } else {
                System.out.println(i);
            }
        }
    }
}
```

<!-- study-loop:grade q=Q16 attempt=1 date=2026-12-21 grade=通过 score=4/4 -->
> [!success] 批改：Q16 ｜ 通过 ｜ 4/4
> | 维度 | 得分 | 依据 |
> |---|---|---|
> | 可运行 | 1/1 | `javac` 编译通过，`java` 运行退出码 0 |
> | 验收标准 | 2/2 | for 遍历 1~50；`i % 3 == 0` 用 `continue` 跳过；`i == 40` 用 `break` 终止（40 不是 3 的倍数，会走到 break 分支）；其余数字逐一打印 |
> | 输出证据 | 1/1 | 代跑输出 `1,2,4,5,7,8,…,37,38` 共 26 个数：39 被 continue 跳过，40 触发 break 后不再输出 |
> **亮点**：`continue` 和 `break` 各司其职，判断顺序不影响结果。
> **备注（不计分）**：`if / else if / else` 可以写成平铺判断更直观：`if (i % 3 == 0) continue; if (i == 40) break; System.out.println(i);`；`i < 51` 建议写成 `i <= 50`，和题意一一对应。
> **错因分类**：无
> **依据**：[[03-流程控制]]「循环控制关键字」
> **下一步**：进入下一题。
<!-- /study-loop:grade -->

4. 自定义方法：定义一个方法，方法能够接收三个整数，然后找出的最小值返回

**我的代码（demo4.java）**

```java
package cn.itcast.HomeWork.Day01;
// 自定义方法：定义一个方法，方法能够接收三个整数，然后找出的最小值返回
public class demo4 {
    public static void main(String[] args) {
        int min = getMin(100, 20, 30);
        System.out.println(min);
    }
    public static int getMin(int a, int b, int c) {
        if (a < b && a < c) {
            return a;
        } else if (b < a && b < c) {
            return b;
        } else {
            return c;
        }
    }
}
```

<!-- study-loop:grade q=Q17 attempt=1 date=2026-12-21 grade=部分通过 score=3/4 -->
> [!warning] 批改：Q17 ｜ 部分通过 ｜ 3/4
> | 维度 | 得分 | 依据 |
> |---|---|---|
> | 可运行 | 1/1 | `javac` 编译通过，`java` 运行退出码 0 |
> | 验收标准 | 1/2 | 三个数互不相等时正确（`getMin(100, 20, 30)` 返回 20）；最小值相等时出错：`getMin(5, 5, 10)` 返回 10 |
> | 输出证据 | 1/1 | 代跑 `demo4` 输出 `20`；补充测试 `(5,5,10) → 10`、`(5,10,5) → 5`、`(10,5,5) → 5`、`(5,5,5) → 5`，第一组与预期 5 不符 |
> **亮点**：方法签名正确（接收三个 int、返回 int），main 中调用并输出。
> **缺口**：`a < b && a < c` 和 `b < a && b < c` 都用了严格小于，把「相等」排除在外；当 a、b 同为最小值时两个分支都不命中，落到 `else` 返回了 c。
> **最小修正**：改成逐个比较——`int min = a; if (b < min) min = b; if (c < min) min = c; return min;`（或直接 `return Math.min(Math.min(a, b), c);`）。
> **错因分类**：边界遗漏
> **依据**：[[03-流程控制]]「if分支结构」、[[04-方法]]
> **下一步**：修正后补测 `(5,5,10)`、`(5,10,5)`、`(10,5,5)`、`(5,5,5)`，全部返回 5 再进下一题。
<!-- /study-loop:grade -->

5. 方法重载：定义重载方法，分别实现两个整数求和、两个小数求和、三个整数求和，在main方法中分别调用并输出结果

**我的代码**：未找到对应文件（`HomeWork/Day01/` 下只有 `demo1.java`、`demo02.java`、`demo3.java`、`demo4.java`，没有方法重载的代码）。

``` java
package cn.itcast.HomeWork.Day01;  
// 方法重载：定义重载方法，分别实现两个整数求和、两个小数求和、三个整数求和，在main方法中分别调用并输出结果  
public class demo5 {  
    public static void main(String[] args) {  
        int sum1 = getSum(10, 20);  
        double sum2 = getSum(10.5, 20.5);  
        int sum3 = getSum(10, 20, 30);  
        System.out.println(sum1);  
        System.out.println(sum2);  
        System.out.println(sum3);  
  
    }    public static int getSum(int a, int b) {  
        return a + b;  
    }    public static double getSum(double a, double b) {  
        return a + b;  
    }    public static int getSum(int a, int b, int c) {  
        return a + b + c;  
    }}
```

<!-- study-loop:grade q=Q18 attempt=1 date=2026-12-21 grade=未通过 score=0/4 -->
> [!failure] 批改：Q18 ｜ 未通过（未作答） ｜ 0/4
> | 维度 | 得分 | 依据 |
> |---|---|---|
> | 可运行 | 0/1 | 未提交代码 |
> | 验收标准 | 0/2 | 未覆盖：需要「两个整数求和」「两个小数求和」「三个整数求和」三个重载方法，并在 main 中分别调用输出 |
> | 输出证据 | 0/1 | 未覆盖：没有任何运行输出 |
> **最小修正**：在同一个类里写三个同名方法 `add`，参数列表分别为 `(int a, int b)`、`(double a, double b)`、`(int a, int b, int c)`，再在 main 里各调用一次并打印结果。
> **错因分类**：审题遗漏（漏做）
> **依据**：[[04-方法]]「方法的重载」
> **下一步**：补写这道题，运行后把代码和输出发我，我重批（`attempt=2`）。
<!-- /study-loop:grade -->