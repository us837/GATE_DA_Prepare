@@ co-lim | CO | Functions and limits | 80
@why Short chapter, clear marks. One limit question is common.
@videos kfF40MiS7zA,kRHvyIzwjG4,1KCZXMcxHWI
@ncert kemh112|Class 11 Maths, Ch 12: Limits and Derivatives
@ncert kemh102|Class 11 Maths, Ch 2: Relations and Functions
@book openstaxcalc|Chapters 1 and 2
## The idea
A limit asks: **where is $f(x)$ going as $x$ gets close to $a$?** It does not care about the value exactly at $a$.

The limit exists only when the left side and the right side go to the same number.

## Method
1. Put the value in. If you get a normal number, you are done.
2. If you get $\frac00$ or $\frac\infty\infty$: factor, use a standard limit, or use L'Hôpital.
3. If you get $\infty-\infty$ with roots: multiply by the conjugate.
4. If $x\to\infty$ in a fraction: divide by the highest power.

## Standard limits (as $x\to0$)
| | |
|---|---|
| $\dfrac{\sin x}x\to1$ | $\dfrac{1-\cos x}{x^2}\to\dfrac12$ |
| $\dfrac{e^x-1}x\to1$ | $\dfrac{\ln(1+x)}x\to1$ |
| $(1+x)^{1/x}\to e$ | $\dfrac{a^x-1}{x}\to\ln a$ |

**L'Hôpital:** for $\frac00$ or $\frac\infty\infty$ only, $\lim\dfrac{f}{g}=\lim\dfrac{f'}{g'}$. Differentiate top and bottom **separately**.

**The $1^\infty$ form:** $\lim f^{\,g}=e^{\lim g(f-1)}$.

:::example Conjugate
$\displaystyle\lim_{t\to\infty}\sqrt{t^2+t}-t=\lim\frac{t}{\sqrt{t^2+t}+t}=\frac1{1+1}=\frac12$
:::

:::example Using small-x expansions
$\displaystyle\lim_{x\to0}\frac{\ln((x^2+1)\cos x)}{x^2}$. For small $x$: $\ln(1+x^2)\approx x^2$ and $\ln\cos x\approx-\frac{x^2}2$. So the limit is $1-\frac12=\frac12$.
:::

:::mistake
Do not use L'Hôpital when direct substitution works. $\lim_{x\to0}\frac{x+1}{x+2}=\frac12$, not 1.
:::
???
Q nat 1 = 3
Find $\displaystyle\lim_{x\to0}\frac{\sin 3x}{x}$.
> $3\cdot\frac{\sin3x}{3x}\to3$.
%% round(sin(3e-6)/1e-6,4)
Q nat 2 = 0.5
Find $\displaystyle\lim_{x\to0}\frac{e^x-1-x}{x^2}$. (one decimal)
> $e^x=1+x+\frac{x^2}2+\dots$, so the limit is $\frac12$.
%% round((exp(1e-4)-1-1e-4)/1e-8,3)
Q mcq 2
$\displaystyle\lim_{x\to\infty}\left(1+\frac3x\right)^{2x}$ equals
- $e^{3}$
- $e^{5}$
* $e^6$
- $\infty$
> $1^\infty$ form: $e^{\lim 2x\cdot3/x}=e^6$.
%% abs((1+3/1e7)**(2e7)/exp(6)-1)<1e-4
Q nat 1 = 6
Find $\displaystyle\lim_{x\to3}\frac{x^2-9}{x-3}$.
> $x+3\to6$.
%% 6

@@ co-diff | CO | Continuity and differentiability | 75
@why "For which $a,b$ is the function differentiable?" is a standard 2-mark question.
@videos 9vKqVkMQHKk,mTvFcxI5MdE,YG15m2VwSjA
@ncert lemh105|Class 12 Maths, Ch 5: Continuity and Differentiability
@book openstaxcalc|Chapters 2 and 3
## The idea
- **Continuous at $a$:** you can draw through the point without lifting the pen. $\lim_{x\to a}f(x)=f(a)$.
- **Differentiable at $a$:** the curve is smooth there, with one clear slope. No corner.

{{fig:contdiff}}

$$\text{differentiable}\Rightarrow\text{continuous}$$

The reverse is false: $|x|$ is continuous at 0 but has a corner there.

## Derivative
$$f'(a)=\lim_{h\to0}\frac{f(a+h)-f(a)}h$$

**Rules:** product $(uv)'=u'v+uv'$, quotient $\left(\frac uv\right)'=\frac{u'v-uv'}{v^2}$, chain $f(g(x))'=f'(g(x))\,g'(x)$.

| $f$ | $x^n$ | $e^x$ | $\ln x$ | $\sin x$ | $\cos x$ | $a^x$ |
|---|---|---|---|---|---|---|
| $f'$ | $nx^{n-1}$ | $e^x$ | $\frac1x$ | $\cos x$ | $-\sin x$ | $a^x\ln a$ |

**Sigmoid:** if $\sigma(x)=\frac1{1+e^{-x}}$ then $\sigma'=\sigma(1-\sigma)$. Used in logistic regression and neural networks.

## Joining two pieces
At the joining point: make the **values** equal, then make the **slopes** equal.

:::example Find a and b
$f(x)=x^2$ for $x\le1$ and $ax+b$ for $x>1$. Slopes: $a=2$. Values: $a+b=1$, so $b=-1$.
:::

## Two theorems
- **Mean value theorem:** a smooth $f$ on $[a,b]$ has a point $c$ with $f'(c)=\frac{f(b)-f(a)}{b-a}$.
- **Rolle:** if also $f(a)=f(b)$, some $c$ has $f'(c)=0$.
???
Q nat 1 = 0.24 ~0.001
$f(x)=\frac1{1+e^{-x}}$. Find $f'(x)$ at the point where $f(x)=0.4$. (two decimals)
> $f'=f(1-f)=0.4\times0.6=0.24$.
%% .24
Q nat 2 = 5
$f(x)=kx+1$ for $x\le2$ and $f(x)=x^2+7$ for $x>2$. For which $k$ is $f$ continuous at 2?
> $2k+1=11$, so $k=5$.
%% (11-1)/2
Q msq 2
Which functions are differentiable at $x=0$?
- $|x|$
* $x|x|$
* $x^2$
- $\max(0,x)$
> $x|x|$ has slope $2|x|$, which is 0 at 0. $\max(0,x)$ is ReLU and has a corner.
Q mcq 1
Every differentiable function is
* continuous
- monotonic
- bounded
- twice differentiable
> Differentiable implies continuous.

@@ co-taylor | CO | Taylor series | 50
@why Taylor series give fast answers for limits and high derivatives.
@videos 3d6DsjIBzJ4
@ncert kemh108|Class 11 Maths, Ch 8: Sequences and Series (for sums)
@book openstaxcalc|Volume 2, Chapter 6
## The idea
Near a point, copy any smooth function with a polynomial. Match the value, then the slope, then the bend, and so on.

$$f(x)=f(a)+f'(a)(x-a)+\frac{f''(a)}{2!}(x-a)^2+\frac{f'''(a)}{3!}(x-a)^3+\cdots$$

At $a=0$ it is called the Maclaurin series.

{{fig:taylor}}

## Learn these
- $e^x=1+x+\frac{x^2}{2!}+\frac{x^3}{3!}+\cdots$
- $\sin x=x-\frac{x^3}{3!}+\frac{x^5}{5!}-\cdots$ (odd powers only)
- $\cos x=1-\frac{x^2}{2!}+\frac{x^4}{4!}-\cdots$ (even powers only)
- $\ln(1+x)=x-\frac{x^2}2+\frac{x^3}3-\cdots$ for $-1<x\le1$
- $\frac1{1-x}=1+x+x^2+\cdots$ for $|x|<1$

## The derivative trick
The number in front of $x^n$ equals $\frac{f^{(n)}(0)}{n!}$. So **$f^{(n)}(0)=n!\times$ that number.**

:::example Tenth derivative
$f(x)=\frac{e^x-e^{-x}}2$. The series has only odd powers. So $f^{(10)}(0)=0$. (GATE 2025)
:::

:::example Sum of a series
$\sum_{i=0}^\infty 2^{-i}=\frac1{1-1/2}=2$ and $\sum_{j=1}^\infty3^{-j}=\frac{1/3}{1-1/3}=\frac12$. Their product is 1. (GATE 2026)
:::
???
Q nat 2 = 60
$f(x)=x^3\,e^{x}$. Find $f^{(5)}(0)$.
> The coefficient of $x^5$ is $\frac1{2!}$. So $5!\times\frac12=60$.
%% 120/2
Q mcq 1
The coefficient of $x^4$ in the Maclaurin series of $\cos x$ is
- $-\frac1{24}$
* $\frac1{24}$
- $\frac14$
- 0
> $+\frac{x^4}{4!}$.
Q nat 2 = 2.5 ~0.001
Approximate $e^x$ at $x=1$ using terms up to $x^2$. (one decimal)
> $1+1+\frac12=2.5$.
%% 2.5

@@ co-opt | CO | Maxima, minima and optimisation | 80
@why The most asked calculus topic in GATE DA. Training a model is also just finding a minimum.
@videos iowgagGZt7k,sDv4f4s2SB8
@ncert lemh106|Class 12 Maths, Ch 6: Application of Derivatives
@book openstaxcalc|Chapter 4
## The idea
At the top of a hill or the bottom of a valley, the ground is flat. So the slope is zero.

{{fig:maxmin}}

## Method
1. Solve $f'(x)=0$. These are the **critical points** (also include points where $f'$ does not exist).
2. Check $f''$:
   - $f''>0$: bends up like a cup → **local minimum**
   - $f''<0$: bends down like a cap → **local maximum**
   - $f''=0$: no answer yet. Check the sign of $f'$ on both sides.
3. On a closed interval $[a,b]$, **also check the end points**. Compare all the values.

An **inflection point** is where the bending changes direction ($f''$ changes sign).

:::example On an interval
$f(x)=x^3-3x$ on $[0,3]$. $f'=3x^2-3=0$ gives $x=1$. Compare $f(0)=0$, $f(1)=-2$, $f(3)=18$. Minimum $-2$ at $x=1$; maximum $18$ at the end point $x=3$.
:::

## Convex functions
If $f''(x)\ge0$ everywhere, $f$ is **convex** (a cup). Every local minimum is the global minimum. If $f''>0$ everywhere there is **at most one** minimum, but maybe none: $e^x$ never reaches a lowest value.

## Gradient descent
Walk downhill in small steps:

$$x_{new}=x_{old}-\eta\,f'(x_{old})$$

$\eta$ is the **learning rate**. Too small is slow. Too big jumps over the minimum.

:::example One step
$f(x)=x^2$, $x=5$, $\eta=0.1$. $f'(5)=10$, so $x_{new}=5-1=4$.
:::
???
Q nat 2 = 2
Find the number of local extreme points of $f(x)=x^3-6x^2+9x+1$.
> $f'=3(x-1)(x-3)$ has two roots and changes sign at both.
%% 2
Q nat 2 = 25
Two positive numbers have sum 10. Find their largest possible product.
> $x(10-x)$ has its maximum at $x=5$: 25.
%% max(x/10*(10-x/10) for x in range(101))
Q nat 1 = 2.4 ~0.001
$f(w)=(w-1)^2$. Start at $w=3$ with learning rate 0.15. Find $w$ after one gradient descent step. (one decimal)
> $f'(3)=4$. $3-0.15\times4=2.4$.
%% 3-.6
Q msq 2
$f''(x)>0$ for all real $x$. Which are always true?
* $f$ has at most one local minimum
- $f$ has a global minimum
* $f'$ is strictly increasing
* $f$ has no local maximum
> $e^x$ shows that a minimum may not exist.
