@@ ps-count | PS | Counting: permutations and combinations | 75
@why Almost every probability question starts with "how many ways?". Learn to count fast and half the chapter is done.
@videos fSO57tb1Dcs,NAGdC9KpaxE,Q_cnmOtEVec
@ncert kemh106|Class 11 Maths, Ch 6: Permutations and Combinations
@ncert kemh107|Class 11 Maths, Ch 7: Binomial Theorem
@book ross|Chapter 1
## The idea
Counting is about two rules.

- **AND → multiply.** 3 shirts and 2 trousers give $3\times2=6$ outfits.
- **OR → add.** Going by one of 3 buses or one of 2 trains gives $3+2=5$ ways.

Then ask one question: **does order matter?**

{{fig:count}}

## Formulas to remember
| Situation | Formula |
|---|---|
| Arrange $n$ different things | $n!$ |
| Pick $r$ from $n$, order matters | ${}^nP_r=\frac{n!}{(n-r)!}$ |
| Pick $r$ from $n$, order does not matter | $\binom{n}{r}=\frac{n!}{r!(n-r)!}$ |
| Arrange letters with repeats (like BANANA) | $\frac{n!}{p!\,q!\cdots}$ |
| Around a circle | $(n-1)!$ |
| $r$ picks from $n$ types, repeats allowed, order ignored | $\binom{n+r-1}{r}$ |
| Whole number solutions of $x_1+\dots+x_k=n$, each $x_i\ge0$ | $\binom{n+k-1}{k-1}$ |
| Same, but each $x_i\ge1$ | $\binom{n-1}{k-1}$ |

**Inclusion–exclusion:** $|A\cup B|=|A|+|B|-|A\cap B|$. We subtract the overlap because it was counted twice.

:::example Committee with a condition
From 6 men and 4 women, choose 4 people with **at least one woman**.

"At least one" is easier from the other side: all choices minus choices with no woman.

$$\binom{10}{4}-\binom{6}{4}=210-15=195$$
:::

:::example Stars and bars
How many whole number solutions does $x+y+z=5$ have, with $x,y,z\ge0$?

Think of 5 stars and 2 bars that cut them into 3 groups. Choose where the bars go: $\binom{7}{2}=21$.
:::

:::mistake
People use $^nP_r$ for a team. A team has no order, so use $\binom nr$. Use $P$ only when positions differ (president, secretary, seat 1, seat 2).
:::
???
Q nat 1 = 30
In how many different ways can the letters of the word **LEVEL** be arranged?
> 5 letters with 2 L and 2 E: $\frac{5!}{2!\,2!}=30$.
%% len(set(itertools.permutations("LEVEL")))
Q mcq 1
How many solutions does $a+b+c=10$ have if $a,b,c$ are positive integers?
- 66
* 36
- 45
- 120
> Each is at least 1, so use $\binom{n-1}{k-1}=\binom{9}{2}=36$.
%% comb(9,2)==36
Q nat 2 = 24
How many 4-digit numbers can be formed with the digits 1, 2, 3, 4 (each used once) that are greater than 1000?
> Every arrangement starts with 1, 2, 3 or 4, so all of them are above 1000: $4!=24$.
%% 24
Q msq 2
Which statements are true?
* $\binom{8}{3}=\binom{8}{5}$
* $\binom{n}{0}+\binom n1+\dots+\binom nn=2^n$
- ${}^5P_2=\binom52$
* 5 people can sit around a round table in 24 ways
> ${}^5P_2=20$ but $\binom52=10$. Round table: $(5-1)!=24$.

@@ ps-basics | PS | Probability basics: events and axioms | 60
@why Clear language makes hard questions simple. This lesson gives you the words and the rules.
@videos eTEEmAo7xuU,ScdqInkKPEs,R7HsuQXI6yo
@ncert kemh114|Class 11 Maths, Ch 14: Probability
@ncert jemh114|Class 10 Maths, Ch 14: Probability (if you want the very basics)
@book ross|Chapter 2
## The idea
- **Experiment:** something with an uncertain result, like rolling a die.
- **Sample space $S$:** all possible results. For a die, $S=\{1,2,3,4,5,6\}$.
- **Event:** any set of results. "Even number" is $\{2,4,6\}$.

If all results are equally likely, $P(A)=\dfrac{\text{results in }A}{\text{all results}}$.

{{fig:venn}}

## The three axioms
1. $P(A)\ge 0$
2. $P(S)=1$
3. If $A$ and $B$ cannot happen together, $P(A\cup B)=P(A)+P(B)$

Everything else follows from these:

- $P(A^c)=1-P(A)$
- $P(A\cup B)=P(A)+P(B)-P(A\cap B)$
- If $A\subseteq B$ then $P(A)\le P(B)$

## Independent is not the same as mutually exclusive
| | Meaning | Test |
|---|---|---|
| Mutually exclusive | They cannot both happen | $P(A\cap B)=0$ |
| Independent | One tells you nothing about the other | $P(A\cap B)=P(A)P(B)$ |

If both events have positive probability, they **cannot** be both. If $A$ happens and they are exclusive, you know $B$ did not happen, so $A$ gave you information.

If $A,B$ are independent, then $A^c,B$ are independent, and so are $A^c,B^c$.

:::example At least one six
Roll a fair die 4 times. Find the probability of at least one six.

$P(\text{no six})=(5/6)^4=0.482$, so $P(\text{at least one})=1-0.482=0.518$.
:::

:::mistake
Do not add probabilities unless the events are exclusive. Subtract the overlap.
:::
???
Q nat 1 = 0.1
$P(A)=0.5$, $P(B)=0.4$ and $P(A\cup B)=0.8$. Find $P(A\cap B)$. (one decimal)
> $0.5+0.4-0.8=0.1$.
%% .5+.4-.8
Q mcq 1
$A$ and $B$ are independent with $P(A)=0.3$, $P(B)=0.5$. Then $P(A^c\cap B^c)$ is
- 0.15
- 0.20
* 0.35
- 0.65
> Complements are independent too: $0.7\times0.5=0.35$.
%% abs(.7*.5-.35)<1e-9
Q msq 2
Two events have $P(A)=0.4$, $P(B)=0.6$ and are mutually exclusive. Which are true?
* $P(A\cup B)=1$
- $A$ and $B$ are independent
* $P(A\mid B)=0$
* $B=A^c$ up to an event of probability zero
> $P(A\cap B)=0\neq0.24$, so they are not independent. Together they fill the whole probability 1.
Q nat 2 = 0.25 ~0.005
Two fair dice are rolled. Find the probability that the product of the numbers is odd. (two decimals)
> Both must be odd: $\frac12\times\frac12=0.25$.
%% sum((a*b)%2 for a in range(1,7) for b in range(1,7))/36

@@ ps-bayes | PS | Conditional probability and Bayes theorem | 90
@why Bayes theorem has appeared in every GATE DA paper so far. It is also the base of Naive Bayes and Bayesian networks.
@videos HZGCoVF3YvM,yFgJUb7fzfs,SrCuG0tSJqI,SktJqrYereQ
@ncert lemh207|Class 12 Maths, Ch 13: Probability
@book ross|Chapter 3
## The idea
Conditional probability means: **I already know $B$ happened. Now how likely is $A$?** The world shrinks to $B$.

$$P(A\mid B)=\frac{P(A\cap B)}{P(B)}$$

So $P(A\cap B)=P(A\mid B)\,P(B)$. This is the **chain rule**.

## Total probability
Suppose the causes $C_1,\dots,C_n$ do not overlap and cover everything. Then

$$P(E)=\sum_i P(E\mid C_i)P(C_i)$$

## Bayes theorem
Bayes turns the question around. You know $P(\text{evidence}\mid\text{cause})$ and want $P(\text{cause}\mid\text{evidence})$.

$$P(C_k\mid E)=\frac{P(E\mid C_k)P(C_k)}{\sum_i P(E\mid C_i)P(C_i)}$$

In words: **the path you want, divided by the sum of all paths.** Draw a tree and it becomes easy.

{{fig:bayestree}}

:::example Medical test
1% of people have a disease. The test is positive for 90% of sick people and for 5% of healthy people. You test positive. What is the chance you are sick?

- Sick and positive: $0.01\times0.9=0.009$
- Healthy and positive: $0.99\times0.05=0.0495$

$$P=\frac{0.009}{0.009+0.0495}=0.154$$

Only about 15%. The disease is rare, so most positives are false alarms.
:::

:::mistake
$P(A\mid B)$ and $P(B\mid A)$ are different. Before you calculate, write in words which one is given and which one is asked.
:::

## Conditional independence
$A$ and $B$ are conditionally independent given $C$ if $P(A\cap B\mid C)=P(A\mid C)P(B\mid C)$. Independence does **not** imply conditional independence, and the reverse is also false.
???
Q nat 2 = 0.77 ~0.01
A test is positive for 80% of people with a disease and 10% of people without it. 30% of people have the disease. A person tests positive. Find the probability that the person has the disease. (two decimals)
> $\frac{0.3\times0.8}{0.3\times0.8+0.7\times0.1}=\frac{0.24}{0.31}=0.774$.
%% .24/.31
Q mcq 1
A family has two children. At least one is a boy. Boys and girls are equally likely. The probability that both are boys is
- 1/2
* 1/3
- 1/4
- 2/3
> Possible: BB, BG, GB. One of the three is BB.
Q nat 2 = 0.4 ~0.01
Bag 1 has 3 red and 2 blue balls. Bag 2 has 1 red and 4 blue balls. A bag is chosen at random and one ball is drawn. Find the probability that it is red. (one decimal)
> $\frac12\cdot\frac35+\frac12\cdot\frac15=0.4$.
%% .5*.6+.5*.2
Q msq 2
Which are always true (all conditioning events have positive probability)?
* $P(A\mid B)+P(A^c\mid B)=1$
- $P(A\mid B)+P(A\mid B^c)=1$
* If $A\subseteq B$, then $P(A\mid B)\ge P(A)$
* If $A$ and $B$ are independent, $P(A\mid B)=P(A)$
> The second is wrong: the two terms live in different worlds. For the third, $P(A\mid B)=P(A)/P(B)\ge P(A)$.

@@ ps-rv | PS | Random variables, mean and variance | 90
@why PMF, PDF, CDF, mean and variance are the tools you use in all remaining probability questions.
@videos mcwNUN4jOns,s7mChzx0fd0,UvfJuF_SaGs,35FYRL1kD28
@ncert kest105|Class 11 Statistics, Ch 5: Measures of Central Tendency
@ncert kemh113|Class 11 Maths, Ch 13: Statistics
@ncert lemh207|Class 12 Maths, Ch 13: Probability (random variables)
@book ross|Chapters 4 and 5
## The idea
A **random variable** turns the result of an experiment into a number. "Number of heads in 3 tosses" is a random variable.

| | Discrete (countable) | Continuous (any value in a range) |
|---|---|---|
| Described by | PMF $p(x)=P(X=x)$ | PDF $f(x)$ |
| Total is 1 | $\sum p(x)=1$ | $\int f(x)\,dx=1$ |
| Probability | add the $p(x)$ | area under $f$ |
| Single point | can be positive | always $0$ |

**CDF:** $F(x)=P(X\le x)$. It works for both types. It never goes down, starts at 0 and ends at 1. For a discrete variable it jumps. For a continuous one, $f(x)=F'(x)$.

{{fig:pdfcdf}}

## Mean (expectation)
$$E[X]=\sum x\,p(x)\qquad\text{or}\qquad \int x f(x)\,dx$$

- $E[aX+b]=aE[X]+b$
- $E[X+Y]=E[X]+E[Y]$ **always**, even if they are dependent
- $E[g(X)]=\sum g(x)p(x)$

## Variance and standard deviation
Variance measures spread around the mean.

$$\operatorname{Var}(X)=E[(X-\mu)^2]=E[X^2]-(E[X])^2$$

- $\operatorname{Var}(aX+b)=a^2\operatorname{Var}(X)$. Shifting does not change spread.
- If $X,Y$ are independent: $\operatorname{Var}(X+Y)=\operatorname{Var}(X)+\operatorname{Var}(Y)$
- Standard deviation $\sigma=\sqrt{\operatorname{Var}(X)}$

## Mean, median, mode of data
- **Mean:** the average. Outliers pull it.
- **Median:** the middle value after sorting. For a continuous variable, solve $F(m)=0.5$.
- **Mode:** the most frequent value (the peak of the PDF).
- Sample variance divides by $n-1$. Population variance divides by $n$.

:::example From PDF to everything
$f(x)=2x$ for $0\le x\le1$.

- $E[X]=\int_0^1 2x^2dx=\frac23$
- $E[X^2]=\int_0^1 2x^3dx=\frac12$
- $\operatorname{Var}=\frac12-\frac49=\frac1{18}$
- Median: $F(m)=m^2=0.5$, so $m=0.707$
:::

:::mistake
$E[X^2]$ is not $(E[X])^2$. The gap between them is exactly the variance.
:::
???
Q nat 1 = 3
$X$ takes the values 1, 2, 5 with probabilities 0.2, 0.4, 0.4. Find $E[X]$.
> $0.2+0.8+2.0=3$.
%% .2+.8+2
Q nat 2 = 2.8 ~0.01
For the same $X$ (values 1, 2, 5 with probabilities 0.2, 0.4, 0.4), find the variance. (one decimal)
> $E[X^2]=0.2+1.6+10=11.8$. Variance $=11.8-9=2.8$.
%% .2+1.6+10-9
Q mcq 1
If $\operatorname{Var}(X)=4$, then $\operatorname{Var}(3-2X)$ is
- $-8$
- 8
- 11
* 16
> $(-2)^2\times4=16$. The constant 3 does nothing.
Q msq 2
$F(x)$ is the CDF of a random variable. Which are true?
* It never decreases
* It is right-continuous
- It is always strictly positive
* $P(a<X\le b)=F(b)-F(a)$
> $F(x)$ can be exactly 0, for example to the left of the smallest value.

@@ ps-disc | PS | Discrete distributions | 75
@why Bernoulli, binomial and Poisson questions are free marks when you recognise the story behind each one.
@videos 8IdqDTVlMFQ,eOMv_Fio4-4,J8jNoF-K8E8,EiLgssX-lXw
@ncert lemh207|Class 12 Maths, Ch 13: Probability
@book ross|Chapter 4
## Learn the story, then the formula
| Name | Story | $P(X=k)$ | Mean | Variance |
|---|---|---|---|---|
| Uniform on $1..n$ | Fair die | $\frac1n$ | $\frac{n+1}2$ | $\frac{n^2-1}{12}$ |
| Bernoulli($p$) | One yes/no trial | $p$ or $1-p$ | $p$ | $p(1-p)$ |
| Binomial($n,p$) | Number of yes in $n$ independent trials | $\binom nk p^k(1-p)^{n-k}$ | $np$ | $np(1-p)$ |
| Geometric($p$) | Trials until the first yes | $(1-p)^{k-1}p$ | $\frac1p$ | $\frac{1-p}{p^2}$ |
| Poisson($\lambda$) | Count of rare events in a fixed time | $\frac{e^{-\lambda}\lambda^k}{k!}$ | $\lambda$ | $\lambda$ |

{{fig:binom}}

The syllabus lists Poisson beside continuous distributions, but it is a **discrete** distribution. Geometric is not named in the syllabus, but "expected number of tosses" questions need it.

## Useful facts
- A binomial is a sum of $n$ independent Bernoulli variables.
- If $n$ is large and $p$ is small, Binomial($n,p$) is close to Poisson($np$).
- Sum of independent Poisson($a$) and Poisson($b$) is Poisson($a+b$).

:::example Poisson
A shop gets 3 customers per hour on average. Probability of no customer in one hour: $e^{-3}=0.0498$.

In **two** hours the mean becomes $6$, so the probability of none is $e^{-6}$. Always scale $\lambda$ to the time asked.
:::

:::example Expected tosses
How many times do you toss a fair coin until the first head, on average? $1/p=2$.
:::

:::mistake
For "at least one", do not add many terms. Use $1-P(X=0)$.
:::
???
Q nat 2 = 0.31 ~0.01
A fair coin is tossed 5 times. Find the probability of exactly 3 heads. (two decimals)
> $\binom53/2^5=10/32=0.3125$.
%% 10/32
Q nat 1 = 4
$X$ is Poisson and $E[X^2]=20$. Find the mean of $X$.
> $E[X^2]=\lambda+\lambda^2=20$ gives $\lambda=4$.
%% 4 if 4+16==20 else 0
Q mcq 2
$X\sim\text{Binomial}(n,p)$ has mean 6 and variance 2.4. Then $n$ is
- 8
* 10
- 12
- 15
> $1-p=2.4/6=0.4$, so $p=0.6$ and $n=6/0.6=10$.
%% abs(6/(1-2.4/6)-10)<1e-9
Q nat 2 = 6
A fair die is thrown until a 4 appears. What is the expected number of throws?
> Geometric with $p=1/6$, so the mean is 6.
%% 6

@@ ps-cont | PS | Continuous distributions | 100
@why Exponential and normal questions come every year. t and chi-squared are needed for tests.
@videos bSmREV3vJiU,RVDDgjgNPM4,OEZuKeQEhcw,rzFX5NWojp0
@ncert lemh207|Class 12 Maths, Ch 13: Probability (for the basics)
@book ross|Chapter 5
## The main ones
| Name | PDF | Mean | Variance |
|---|---|---|---|
| Uniform($a,b$) | $\frac1{b-a}$ | $\frac{a+b}2$ | $\frac{(b-a)^2}{12}$ |
| Exponential($\lambda$) | $\lambda e^{-\lambda x},\ x\ge0$ | $\frac1\lambda$ | $\frac1{\lambda^2}$ |
| Normal($\mu,\sigma^2$) | $\frac1{\sigma\sqrt{2\pi}}e^{-(x-\mu)^2/2\sigma^2}$ | $\mu$ | $\sigma^2$ |

## Exponential: waiting time
$$P(X>t)=e^{-\lambda t},\qquad F(t)=1-e^{-\lambda t}$$

It is **memoryless**: $P(X>s+t\mid X>s)=P(X>t)$. If you already waited 10 minutes, the remaining wait has the same distribution as at the start.

Median $=\frac{\ln2}\lambda$. Watch the wording: "mean 5" means $\lambda=1/5$.

## Normal: the bell curve
{{fig:normal}}

Turn any normal into the **standard normal** $Z\sim N(0,1)$ with $Z=\dfrac{X-\mu}\sigma$.

- About 68% of values lie within $1\sigma$, 95% within $2\sigma$, 99.7% within $3\sigma$.
- By symmetry $\Phi(-z)=1-\Phi(z)$.
- If $X,Y$ are independent normals, $X\pm Y$ is normal with mean $\mu_x\pm\mu_y$ and variance $\sigma_x^2+\sigma_y^2$. **Variances add even when you subtract.**

## Chi-squared and t
- **Chi-squared** with $n$ degrees of freedom: $Z_1^2+\dots+Z_n^2$. Mean $n$, variance $2n$. Never negative, skewed to the right. $\chi^2_2$ is the same as an exponential with mean 2.
- **t** with $n$ degrees of freedom: looks like the normal but has **heavier tails**. Centre at 0. As $n$ grows it becomes $N(0,1)$. We use it when $\sigma$ is not known.

{{fig:tchi}}

:::example Normal
Marks are $N(60,10^2)$. What share scores above 75?

$z=(75-60)/10=1.5$. $P(Z>1.5)=1-0.9332=0.0668$, so about 6.7%.
:::

:::example Memoryless
$X$ is exponential and $P(X>5)=0.35$. Then $P(X>10\mid X>5)=P(X>5)=0.35$. No calculation needed.
:::
???
Q mcq 1
$X$ is exponential with mean 4. $P(X>8)$ is
- $e^{-32}$
- $e^{-1/2}$
* $e^{-2}$
- $1-e^{-2}$
> $\lambda=1/4$, so $e^{-8/4}=e^{-2}$.
Q nat 2 = 3
$X$ is uniform on $[a,b]$ with mean 5 and variance 3. Find $b-5$.
> $(b-a)^2/12=3$, so $b-a=6$ and $b=8$. Then $b-5=3$.
%% sqrt(36)/2
Q nat 2 = 5
$X\sim N(10,9)$ and $Y\sim N(4,16)$ are independent. Find the standard deviation of $X-Y$.
> Variances add: $9+16=25$, so the standard deviation is 5.
%% sqrt(25)
Q msq 2
$Z_1,Z_2$ are independent standard normal variables. Which are true?
* $Z_1^2+Z_2^2$ has mean 2
* $\operatorname{Var}(Z_1^2)=2$
- $Z_1+Z_2$ is standard normal
* $P(Z_1>0)=0.5$
> $Z_1+Z_2$ has variance 2, not 1.

@@ ps-joint | PS | Joint distributions, covariance and correlation | 100
@why Conditional expectation and covariance questions are common 2-mark questions, and PCA is built on covariance.
@videos rToV1Ejldqg,8CVvEtCtwNI,lQ-johT9_aA,bgkKfu7c0F0
@ncert kest106|Class 11 Statistics, Ch 6: Correlation
@book ross|Chapters 6 and 7
## The idea
A **joint** distribution describes two variables together. From the joint table you can find everything else.

| | $Y=0$ | $Y=1$ | Marginal of $X$ |
|---|---|---|---|
| $X=0$ | 0.1 | 0.3 | **0.4** |
| $X=1$ | 0.2 | 0.4 | **0.6** |
| Marginal of $Y$ | **0.3** | **0.7** | 1 |

- **Marginal:** add along a row or column. $f_X(x)=\int f(x,y)\,dy$.
- **Conditional:** joint divided by marginal. $f_{X\mid Y}(x\mid y)=\dfrac{f(x,y)}{f_Y(y)}$. From the table, $P(X=1\mid Y=1)=0.4/0.7$.
- **Independent** if joint = product of marginals **everywhere**. Here $0.4\times0.3=0.12\ne0.1$, so not independent.

## Conditional expectation
$E[X\mid Y=y]$ is the average of $X$ inside the world $Y=y$.

$$E[X]=E\big[E[X\mid Y]\big]$$
$$\operatorname{Var}(X)=E[\operatorname{Var}(X\mid Y)]+\operatorname{Var}(E[X\mid Y])$$

## Covariance and correlation
$$\operatorname{Cov}(X,Y)=E[XY]-E[X]E[Y]\qquad \rho=\frac{\operatorname{Cov}(X,Y)}{\sigma_X\sigma_Y}$$

{{fig:corr}}

- $-1\le\rho\le1$. It measures only **straight-line** relation.
- $\operatorname{Var}(X+Y)=\operatorname{Var}X+\operatorname{Var}Y+2\operatorname{Cov}(X,Y)$
- $\operatorname{Cov}(aX+b,\,cY+d)=ac\operatorname{Cov}(X,Y)$
- Independent ⟹ covariance 0. **The reverse is not true.**

:::example Zero covariance but dependent
$X$ is uniform on $(-1,1)$ and $Y=X^2$. Then $E[XY]=E[X^3]=0$ and $E[X]=0$, so the covariance is 0. But $Y$ is fully decided by $X$.
:::

:::example Integral over a triangle
$f(x,y)=2$ on $0<y<x<1$. Find $P(X+Y<1)$.

The area where $y<x$ and $x+y<1$ is a triangle with corners $(0,0),(1,0),(0.5,0.5)$. Area $=0.25$. Probability $=2\times0.25=0.5$. For a constant density, use areas, not integrals.
:::
???
Q nat 2 = 0.06 ~0.005
Two fair coins are tossed. $X=1$ if both are heads, else 0. $Y=1$ if at least one is a head, else 0. Find $\operatorname{Cov}(X,Y)$. (two decimals)
> $XY=X$, so $E[XY]=\frac14$. Cov $=\frac14-\frac14\cdot\frac34=\frac1{16}=0.0625$.
%% 1/16
Q nat 1 = 7
$\operatorname{Var}(X)=4$, $\operatorname{Var}(Y)=9$, $\operatorname{Cov}(X,Y)=3$. Find $\operatorname{Var}(X-Y)$.
> $4+9-2\times3=7$.
%% 7
Q mcq 2
$N$ is the result of a fair die. Then a fair coin is tossed $N$ times and $H$ is the number of heads. $E[H]$ is
- 1.5
* 1.75
- 3
- 3.5
> $E[H]=E[E[H\mid N]]=E[N/2]=3.5/2=1.75$.
%% 3.5/2==1.75
Q msq 2
$Y=3-2X$ and $\operatorname{Var}(X)>0$. Which are true?
* $\rho(X,Y)=-1$
* $\operatorname{Cov}(X,Y)=-2\operatorname{Var}(X)$
- $\rho(X,Y)=-2$
* $X$ and $Y$ are dependent
> A perfect falling straight line gives correlation exactly $-1$.

@@ ps-clt | PS | Central limit theorem and confidence intervals | 75
@why This is the bridge from probability to statistics. Usually one direct question.
@videos zeJD6dqJ5lo,YAlJCEDH2uY,TqOeMYtOc1w
@book openstats|Chapters 7 and 8
## The central limit theorem (CLT)
Take a sample of size $n$ from **any** distribution with mean $\mu$ and variance $\sigma^2$. If $n$ is large (about 30 or more), the sample mean is close to normal:

$$\bar X\approx N\!\left(\mu,\frac{\sigma^2}{n}\right)\qquad Z=\frac{\bar X-\mu}{\sigma/\sqrt n}$$

For the sum: $S_n\approx N(n\mu,\,n\sigma^2)$.

{{fig:clt}}

The value $\sigma/\sqrt n$ is the **standard error**. To halve the error you need **4 times** the data.

## Confidence interval
A confidence interval is a range that is likely to catch the true mean.

$$\bar x\pm z\,\frac{\sigma}{\sqrt n}$$

| Confidence | $z$ |
|---|---|
| 90% | 1.645 |
| 95% | 1.96 |
| 99% | 2.576 |

If $\sigma$ is not known and $n$ is small, use $\bar x\pm t_{n-1}\dfrac{s}{\sqrt n}$.

**Correct meaning of 95%:** if we repeat the sampling many times, about 95% of the intervals we build will contain the true mean. The true mean itself is fixed. It does not move.

:::example Interval
$n=100$, $\bar x=50$, $\sigma=10$. The 95% interval is $50\pm1.96\times\frac{10}{10}=(48.04,\ 51.96)$.
:::

:::example CLT for coin counts
Toss a coin with $P(H)=0.25$ for 300 tosses. Mean $=75$, variance $=300(0.25)(0.75)=56.25$, $\sigma=7.5$.

$P(60\le Y\le90)\approx P(-2\le Z\le2)\approx0.954$.
:::

:::mistake
CLT says the **mean of samples** becomes normal. The original data does not become normal.
:::
???
Q nat 2 = 97 ~0.5
$\sigma=10$. What is the smallest sample size so that the 95% confidence interval has half-width at most 2? (use $z=1.96$, answer in integer)
> $n\ge(1.96\times10/2)^2=96.04$, so $n=97$.
%% ceil((19.6/2)**2)
Q mcq 1
A sample of 64 has $\sigma=16$. The standard error of the mean is
- 0.25
- 1
* 2
- 16
> $16/\sqrt{64}=2$.
Q msq 1
Which changes make a confidence interval for the mean **narrower**?
* Increasing the sample size
* Lowering the confidence level from 99% to 90%
- Increasing $\sigma$
- Increasing the confidence level
> The width is $2z\sigma/\sqrt n$.

@@ ps-tests | PS | Hypothesis tests: z, t and chi-squared | 90
@why You need to know which test to use, the statistic, and how to decide.
@videos 0oc49DyA3hU,zJ8e_wAWUzE,VekJxtk4BYM,hpWdDmgsIRE
@book openstats|Chapters 9 to 11
## The idea
It works like a court case. We start by believing the **null hypothesis** $H_0$ ("nothing special"). We reject it only if the data looks very strange under $H_0$.

1. Write $H_0$ and $H_1$.
2. Calculate the test statistic.
3. Compare with the critical value, or compare the p-value with $\alpha$ (usually 0.05).
4. p-value $\le\alpha$ → reject $H_0$. Otherwise we **fail to reject** it.

{{fig:tails}}

**p-value:** the probability of data this extreme or more, **if $H_0$ is true**. It is not the probability that $H_0$ is true.

| | $H_0$ is true | $H_0$ is false |
|---|---|---|
| Reject $H_0$ | Type I error ($\alpha$) | Correct (power $=1-\beta$) |
| Do not reject | Correct | Type II error ($\beta$) |

## Which test?
| Test | Use when | Statistic |
|---|---|---|
| z-test | Mean, $\sigma$ **known** (or $n$ large) | $z=\dfrac{\bar x-\mu_0}{\sigma/\sqrt n}$ |
| t-test | Mean, $\sigma$ **unknown**, small $n$ | $t=\dfrac{\bar x-\mu_0}{s/\sqrt n}$, df $=n-1$ |
| Two-sample t (equal variance) | Compare two means | df $=n_1+n_2-2$ |
| Paired t | Before/after on the same people | t-test on the differences |
| Chi-squared, goodness of fit | Do counts match expected counts? | $\chi^2=\sum\dfrac{(O-E)^2}{E}$, df $=k-1$ |
| Chi-squared, independence | Are two categories related? | Same formula, df $=(r-1)(c-1)$ |

For the independence test, $E=\dfrac{\text{row total}\times\text{column total}}{\text{grand total}}$.

:::example z-test
A company claims bulbs last 1000 h. $\sigma=60$, $n=36$, $\bar x=980$. Test at 5%, two-tailed.

$z=\frac{980-1000}{60/6}=-2$. Since $|-2|>1.96$, reject the claim.
:::

:::example Is the die fair?
60 rolls gave counts 8, 9, 12, 11, 10, 10. Expected count is 10 each.

$\chi^2=\frac{4+1+4+1+0+0}{10}=1.0$ with df 5. The critical value at 5% is 11.07. We do not reject: the die looks fair.
:::
???
Q nat 1 = 2.5 ~0.01
$\bar x=52$, $\mu_0=50$, $s=4$, $n=25$. Find the t statistic. (one decimal)
> $\frac{2}{4/5}=2.5$.
%% 2/(4/5)
Q mcq 1
A chi-squared test of independence on a table with 3 rows and 4 columns has how many degrees of freedom?
- 12
- 11
- 7
* 6
> $(3-1)(4-1)=6$.
Q nat 2 = 4
A coin is tossed 100 times and gives 60 heads. Find the chi-squared statistic for the hypothesis that the coin is fair.
> $\frac{(60-50)^2}{50}+\frac{(40-50)^2}{50}=4$. (Note $z=2$ and $z^2=4$.)
%% 100/50*2
Q msq 2
Which statements are true?
* Lowering $\alpha$ makes a Type I error less likely
- The p-value is the probability that $H_0$ is true
* With a p-value of 0.03 we reject $H_0$ at the 5% level
* With a p-value of 0.03 we do not reject $H_0$ at the 1% level
> The p-value is calculated assuming $H_0$ is true, so it cannot be the probability of $H_0$.
