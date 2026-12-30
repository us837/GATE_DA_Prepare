@@ la-vec | LA | Vectors, span, independence and subspaces | 100
@why These words appear in almost every linear algebra question. Get a picture for each word.
@videos k7RM-ot2NWY,0xOzJXQ5RDI,S0TldEyAq5Q,OtxDAPLXnTg
@book strang|Chapter 3
@book mml|Chapter 2
## The idea
A vector is a list of numbers, like $(2,3)$. You can also see it as an arrow.

A **linear combination** of $v_1,v_2$ is $a\,v_1+b\,v_2$ for any numbers $a,b$.

- **Span:** everything you can reach with linear combinations. Two different directions in 3D span a plane.
- **Independent:** no vector is wasted. None can be made from the others. Formally, $c_1v_1+\dots+c_kv_k=0$ only when all $c_i=0$.
- **Basis:** independent vectors that span the space. Just enough, nothing extra.
- **Dimension:** the number of vectors in a basis.

{{fig:span}}

## Quick tests
- More than $n$ vectors in $\mathbb R^n$ are **always dependent**.
- Any set containing the zero vector is dependent.
- $n$ vectors in $\mathbb R^n$ are independent exactly when the determinant is not zero.
- In general, put them as columns and find the rank. Independent if rank = number of vectors.

## Subspace
A subspace is a flat piece that passes through the origin. Test three things:

1. It contains the zero vector.
2. Adding two members stays inside.
3. Multiplying by any number stays inside.

| Set in $\mathbb R^3$ | Subspace? |
|---|---|
| $x+y+z=0$ | Yes, a plane through the origin |
| $x+y+z=1$ | No, zero is not inside |
| $x\ge0$ | No, multiplying by $-1$ leaves the set |
| $xy=0$ | No, $(1,0,0)+(0,1,0)$ is not inside |

:::example Dependent or not?
$(1,2,3),(4,5,6),(7,8,9)$. Notice $v_1+v_3=2v_2$. So they are dependent and span only a plane.
:::

:::mistake
The union of two subspaces is usually **not** a subspace. The intersection always is.
:::
???
Q nat 2 = 4
For which value of $k$ are $(1,2)$ and $(2,k)$ linearly dependent?
> One must be a multiple of the other: $(2,k)=2(1,2)$, so $k=4$.
%% 4
Q nat 1 = 3
Find the dimension of the subspace of $\mathbb R^4$ given by $x_1+x_2+x_3+x_4=0$.
> One independent condition removes one dimension: $4-1=3$.
%% 3
Q msq 2
Which are subspaces of $\mathbb R^3$?
* $\{(a,b,a+b)\}$
- $\{(a,b,1)\}$
* $\{(0,0,0)\}$
- $\{(x,y,z):x^2+y^2+z^2\le1\}$
> The second has no zero vector. The ball fails when you scale a vector to be long.
Q mcq 1
Five vectors in $\mathbb R^3$ are always
- independent
* dependent
- a basis
- spanning $\mathbb R^3$
> More than 3 vectors in 3 dimensions must be dependent. They may or may not span the space.

@@ la-mat | LA | Matrices and special types | 80
@why "Which statements are true about this matrix" is a favourite multiple-select question.
@videos XkY2DOUCWMU,UzJNd1gNNUE,XgRrTFpoRfo,JT3yq6ni6EY
@ncert lemh103|Class 12 Maths, Ch 3: Matrices
@book mml|Chapter 2
## Multiplication in one line
Row times column. An $m\times n$ matrix times an $n\times p$ matrix gives $m\times p$. In general $AB\ne BA$.

$$(AB)^T=B^TA^T\qquad(AB)^{-1}=B^{-1}A^{-1}$$

**See $Ax$ as a mix of the columns of $A$.** The numbers in $x$ tell you how much of each column to take.

## Special matrices
| Type | Rule | Eigenvalues | Remember |
|---|---|---|---|
| Symmetric | $A^T=A$ | All real | Eigenvectors can be chosen perpendicular |
| Skew-symmetric | $A^T=-A$ | $0$ or purely imaginary | Diagonal is 0 |
| Orthogonal | $Q^TQ=I$ | $\lvert\lambda\rvert=1$ | $Q^{-1}=Q^T$, keeps lengths, $\det=\pm1$ |
| Idempotent | $A^2=A$ | Only 0 or 1 | trace = rank |
| Projection | $P^2=P,\ P^T=P$ | Only 0 or 1 | $I-P$ is also a projection |
| Nilpotent | $A^k=0$ | Only 0 | Never invertible |

**Trace** = sum of the diagonal. $\operatorname{tr}(AB)=\operatorname{tr}(BA)$.

:::example Rotation matrix
$R=\begin{pmatrix}\cos\theta&-\sin\theta\\\sin\theta&\cos\theta\end{pmatrix}$ turns every vector by $\theta$. So $R^n$ turns by $n\theta$. With $\theta=90^\circ$, $R^4=I$. That is how you find $R^{2026}$: $2026=4\times506+2$, so $R^{2026}=R^2=-I$.
:::

:::example Centering matrix (asked in GATE 2026)
$M=I-\frac1n\mathbf 1\mathbf 1^T$ subtracts the mean from a vector. $M^T=M$ and $M^2=M$, so it is a projection. Trace $=n-1$, so its rank is $n-1$.
:::

## Partition (block) matrices
Cut a big matrix into blocks and multiply the blocks as if they were numbers, but **keep the order**.

$$\begin{pmatrix}A&B\\0&D\end{pmatrix}\begin{pmatrix}X\\Y\end{pmatrix}=\begin{pmatrix}AX+BY\\DY\end{pmatrix}$$

- $\det\begin{pmatrix}A&B\\0&D\end{pmatrix}=\det A\cdot\det D$
- The inverse of a block-diagonal matrix is the block diagonal of the inverses.
- If $A$ is invertible, $\det\begin{pmatrix}A&B\\C&D\end{pmatrix}=\det A\cdot\det(D-CA^{-1}B)$
???
Q nat 1 = 3
$A$ is a $5\times5$ idempotent matrix with trace 3. Find its rank.
> For an idempotent matrix, rank = trace.
%% 3
Q msq 2
$Q$ is a real orthogonal matrix. Which are always true?
* $\|Qx\|=\|x\|$ for every $x$
* $|\det Q|=1$
- $Q$ is symmetric
* The columns of $Q$ are orthonormal
> A rotation by 30° is orthogonal but not symmetric.
Q nat 2 = 30
$A$ and $D$ are $2\times2$ matrices with $\det A=5$ and $\det D=6$. Find $\det\begin{pmatrix}A&B\\0&D\end{pmatrix}$.
> Block triangular: $5\times6=30$.
%% 30
Q mcq 1
If $A$ is idempotent and invertible, then $A$ is
- the zero matrix
* the identity matrix
- any orthogonal matrix
- not possible
> $A^2=A$. Multiply by $A^{-1}$ to get $A=I$.

@@ la-det | LA | Determinant, rank and nullity | 90
@why Rank answers most questions about solutions, invertibility and dimension.
@videos Ip3X9LOh2dk,MesPYPsDXMw,KICodegbzzs,THiliFdlp1Q
@ncert lemh104|Class 12 Maths, Ch 4: Determinants
@book strang|Chapters 3 and 5
## Determinant: how much area grows
$\det\begin{pmatrix}a&b\\c&d\end{pmatrix}=ad-bc$. The size tells how much the matrix stretches area. Zero means everything is squashed flat, so there is no inverse.

{{fig:det}}

**Rules for an $n\times n$ matrix**

- $\det(AB)=\det A\det B$, $\det A^T=\det A$, $\det A^{-1}=1/\det A$
- $\det(kA)=k^n\det A$ (not $k\det A$)
- Swap two rows: sign changes. Add a multiple of one row to another: no change.
- Triangular matrix: multiply the diagonal.
- $\det A$ = product of eigenvalues.

## Rank
Rank = number of independent rows = number of independent columns = number of pivots after elimination.

- $\operatorname{rank}(A)\le\min(m,n)$
- $\operatorname{rank}(AB)\le\min(\operatorname{rank}A,\operatorname{rank}B)$
- $\operatorname{rank}(A+B)\le\operatorname{rank}A+\operatorname{rank}B$
- $\operatorname{rank}(A^TA)=\operatorname{rank}(A)$
- $uv^T$ (column times row, both non-zero) has rank 1

## Nullity and the rank–nullity theorem
The **null space** is all $x$ with $Ax=0$. Its dimension is the **nullity**.

$$\operatorname{rank}(A)+\operatorname{nullity}(A)=n\quad(\text{number of columns})$$

## Four subspaces of an $m\times n$ matrix with rank $r$
| Space | Lives in | Dimension |
|---|---|---|
| Column space | $\mathbb R^m$ | $r$ |
| Row space | $\mathbb R^n$ | $r$ |
| Null space | $\mathbb R^n$ | $n-r$ |
| Left null space | $\mathbb R^m$ | $m-r$ |

The row space is perpendicular to the null space.

:::example Factor before you expand
Find $\det(M^2+12M)$ when $\det M=0$. Write it as $\det(M)\cdot\det(M+12I)=0$. This was a real GATE 2024 question.
:::
???
Q nat 1 = 24
$A$ is $3\times3$ with $\det A=3$. Find $\det(2A)$.
> $2^3\times3=24$.
%% 24
Q nat 2 = 2
Find the rank of $\begin{pmatrix}1&2&3\\2&4&6\\1&1&1\end{pmatrix}$.
> Row 2 is twice row 1. Rows 1 and 3 are independent. Rank 2.
%% rank([[1,2,3],[2,4,6],[1,1,1]])
Q nat 1 = 4
A $5\times7$ matrix has rank 3. Find its nullity.
> $7-3=4$.
%% 4
Q msq 2
$A$ is a $4\times4$ matrix with $\det A=0$. Which are always true?
* $Ax=0$ has infinitely many solutions
* 0 is an eigenvalue of $A$
- $A$ has rank 3
* The columns of $A$ are dependent
> Rank is at most 3, but it could be 2, 1 or 0.

@@ la-sys | LA | Linear systems, Gaussian elimination and LU | 90
@why Solving $Ax=b$ is the heart of linear algebra. The syllabus names both methods.
@videos bquV5Ni24Yo,y3Fgpkjnxl0,MIcNv4Q91L4,PAat5sF1shc
@ncert lemh104|Class 12 Maths, Ch 4: Determinants (solving equations)
@book strang|Chapter 2
## How many solutions?
Let $[A\mid b]$ be $A$ with $b$ added as a last column, and $n$ the number of unknowns.

{{fig:lines}}

| Check | Result |
|---|---|
| $\operatorname{rank}A\ne\operatorname{rank}[A\mid b]$ | No solution |
| Ranks equal and $=n$ | Exactly one |
| Ranks equal and $<n$ | Infinitely many, with $n-\text{rank}$ free variables |

There is **never** a system with exactly 2 or 3 solutions. $Ax=0$ always has at least $x=0$.

## Gaussian elimination
Use row operations to make zeros below the diagonal, then solve from the bottom up.

:::example Solve step by step
$x+y+z=6,\quad 2x+3y+z=11,\quad x-y+2z=5$

1. $R_2-2R_1$: $\;y-z=-1$
2. $R_3-R_1$: $\;-2y+z=-1$
3. $R_3+2R_2$: $\;-z=-3$, so $z=3$
4. Back up: $y=2$, then $x=1$.
:::

Cost of elimination for $n$ equations: about $\frac{n^3}3$ multiplications, so $O(n^3)$. Back substitution on a triangular matrix costs only $O(n^2)$.

## LU decomposition
Write $A=LU$ with $L$ lower triangular (1s on the diagonal) and $U$ upper triangular. $U$ is the result of elimination. $L$ stores the multipliers you used.

:::example LU of a 2×2
$A=\begin{pmatrix}2&3\\4&7\end{pmatrix}$. Multiplier $=4/2=2$. Row 2 minus 2 × row 1 gives $(0,1)$.

$$L=\begin{pmatrix}1&0\\2&1\end{pmatrix},\quad U=\begin{pmatrix}2&3\\0&1\end{pmatrix}$$
:::

**Why use LU?** For many right-hand sides $b$, factor once in $O(n^3)$, then solve $Ly=b$ and $Ux=y$ in $O(n^2)$ each. Also $\det A$ = product of the diagonal of $U$. If a pivot becomes 0, swap rows first: $PA=LU$.
???
Q nat 2 = 6
For which $k$ does the system $x+2y=3$, $3x+ky=9$ have infinitely many solutions?
> Row 2 must be 3 × row 1, so $k=6$.
%% 6
Q mcq 1
A system has 4 equations and 6 unknowns, and it is consistent with rank 4. The number of free variables is
- 0
- 4
* 2
- 6
> $6-4=2$.
Q nat 2 = 5
$A=\begin{pmatrix}1&2\\3&11\end{pmatrix}=LU$ with 1s on the diagonal of $L$. Find the entry $u_{22}$.
> Multiplier 3: $11-3\times2=5$.
%% 11-6
Q msq 2
$A$ is a real $n\times n$ matrix. If $Ax=b$ has a unique solution for one particular $b$, then
* $Ax=0$ has only the zero solution
* $Ax=c$ has a unique solution for every $c$
* $A$ is invertible
- $A$ is symmetric
> Uniqueness means the rank is $n$. A square matrix with full rank is invertible.

@@ la-eig | LA | Eigenvalues and eigenvectors | 110
@why One of the most tested topics in linear algebra. PCA and SVD also depend on it.
@videos PFDu9oVAE-g,Ca6AWNkJaXw,4g7ErLcK1Tg,PidzA511n8E
@book strang|Chapter 6
@book mml|Chapter 4
## The idea
Most vectors change direction when you multiply by $A$. A few special ones only get longer or shorter:

$$Av=\lambda v,\qquad v\ne0$$

$v$ is an **eigenvector**. $\lambda$ is its **eigenvalue** (the stretch).

{{fig:eig}}

## How to find them
1. Solve $\det(A-\lambda I)=0$ for $\lambda$.
2. For each $\lambda$, solve $(A-\lambda I)v=0$ for $v$.

For $2\times2$: $\lambda^2-(\text{trace})\lambda+\det=0$.

:::example 2×2
$A=\begin{pmatrix}4&1\\2&3\end{pmatrix}$. Trace 7, determinant 10. $\lambda^2-7\lambda+10=0$ gives $\lambda=5,2$.

For $\lambda=5$: $-x+y=0$, so $v=(1,1)$. For $\lambda=2$: $2x+y=0$, so $v=(1,-2)$.
:::

## Shortcuts that save minutes
- Sum of eigenvalues = trace. Product = determinant.
- Triangular matrix: the eigenvalues are on the diagonal.
- If every row sums to $s$, then $s$ is an eigenvalue with $v=(1,1,\dots,1)$.
- Same eigenvectors, new eigenvalues:

| Matrix | $A^k$ | $A^{-1}$ | $A+cI$ | $cA$ | $p(A)$ |
|---|---|---|---|---|---|
| Eigenvalue | $\lambda^k$ | $1/\lambda$ | $\lambda+c$ | $c\lambda$ | $p(\lambda)$ |

- $A$ and $A^T$ have the same eigenvalues. $AB$ and $BA$ have the same non-zero eigenvalues.
- $uv^T$ has one possibly non-zero eigenvalue: $v^Tu$.
- **Cayley–Hamilton:** a matrix satisfies its own characteristic equation.

## Diagonalisation
If $A$ has $n$ independent eigenvectors, then $A=PDP^{-1}$ and $A^k=PD^kP^{-1}$.

- $n$ **different** eigenvalues → always diagonalisable.
- Repeated eigenvalues → maybe. $\begin{pmatrix}1&1\\0&1\end{pmatrix}$ is not.
- Symmetric → always, with perpendicular eigenvectors: $A=Q\Lambda Q^T$ (spectral theorem).
???
Q nat 1 = 6
The eigenvalues of a $3\times3$ matrix are 1, 2, 3. Find its determinant.
> Product of the eigenvalues.
%% 6
Q nat 2 = 14
The eigenvalues of $A$ ($3\times 3$) are 1, 2, 3. Find the trace of $A^2$.
> $1+4+9=14$.
%% 14
Q mcq 2
Each row of a $3\times3$ matrix $A$ sums to 4. Which number is surely an eigenvalue of $A^2-3A$?
- 0
* 4
- 12
- 16
> $\lambda=4$ for $A$, so $16-12=4$.
%% 16-12==4
Q msq 2
$A$ is a real symmetric matrix. Which are always true?
* All eigenvalues are real
* $A$ is diagonalisable
- $A$ is invertible
* Eigenvectors for different eigenvalues are perpendicular
> The zero matrix is symmetric and not invertible.

@@ la-proj | LA | Projections | 70
@why Projection is the picture behind least squares. It joins linear algebra and machine learning.
@videos LyGKycYT2v0,5ZukXVDD1gI,r4UdRFHLIUs,rFYr4V3zFxQ
@book strang|Chapter 4
@book mml|Chapter 3
## The idea
Shine a light straight down on a stick. The shadow is the **projection**. It is the closest point on the floor to the tip of the stick.

{{fig:proj}}

## Onto a line
Projection of $b$ onto the direction $a$:

$$p=\frac{a^Tb}{a^Ta}\,a\qquad P=\frac{aa^T}{a^Ta}$$

The error $e=b-p$ is perpendicular to $a$.

## Onto the column space of $A$
If the columns of $A$ are independent:

$$P=A(A^TA)^{-1}A^T,\qquad p=Pb$$

If the columns are orthonormal ($Q$), it becomes simply $P=QQ^T$.

**Facts to remember**

- $P^2=P$: the shadow of a shadow is the same shadow.
- $P^T=P$ (orthogonal projection).
- Eigenvalues are only 0 and 1. Trace = rank = dimension of the subspace.
- $I-P$ projects onto the perpendicular part.
- $\|Pb\|\le\|b\|$

## Orthogonality and Gram–Schmidt
Vectors are orthogonal if $a^Tb=0$. To make vectors orthogonal, take each new vector and subtract its projections onto the earlier ones.

:::example Project
Project $b=(3,4)$ onto $a=(1,1)$. $\frac{a^Tb}{a^Ta}=\frac72$, so $p=(3.5,3.5)$ and $e=(-0.5,0.5)$. Check: $e\cdot a=0$ ✓.
:::
???
Q nat 2 = 2
Project $b=(1,2,3)$ onto $a=(1,1,1)$. What is each entry of the projection?
> $\frac{6}{3}=2$. It is the mean of the numbers.
%% 2
Q nat 1 = 2
$P$ is the projection matrix onto a plane through the origin in $\mathbb R^5$. Find its trace.
> Trace = dimension of the subspace = 2.
%% 2
Q msq 2
$P$ is an orthogonal projection matrix, $P\ne I$. Which are always true?
* $P^{10}=P$
* $\det P=0$
- $P$ is an orthogonal matrix
* $(I-P)P=0$
> $P\neq I$ means some eigenvalue is 0, so the determinant is 0 and $P$ cannot be an orthogonal (invertible) matrix.
Q mcq 1
The projection matrix onto the direction $a=(1,2)$ has top-left entry
* $1/5$
- $2/5$
- $4/5$
- $1$
> $P=\frac{1}{5}\begin{pmatrix}1&2\\2&4\end{pmatrix}$.

@@ la-quad | LA | Quadratic forms and definite matrices | 60
@why It helps with "maximum of $x^TAx$" questions, minima, and the idea of convexity.
@videos cvG8W3Fncgw
@book strang|Chapter 6
@book mml|Chapter 3
## The idea
A quadratic form is $x^TAx$. For two variables,

$$\begin{pmatrix}x&y\end{pmatrix}\begin{pmatrix}a&b\\b&c\end{pmatrix}\begin{pmatrix}x\\y\end{pmatrix}=ax^2+2bxy+cy^2$$

So squares go on the diagonal and **half** of the $xy$ number goes in each corner.

{{fig:quad}}

| Name | $x^TAx$ for $x\ne0$ | Eigenvalues | Shape |
|---|---|---|---|
| Positive definite | $>0$ | all $>0$ | bowl |
| Positive semidefinite | $\ge0$ | all $\ge0$ | valley |
| Negative definite | $<0$ | all $<0$ | hill |
| Indefinite | both signs | mixed | saddle |

**Fast test (Sylvester):** a symmetric matrix is positive definite when all leading principal minors are positive. For $2\times2$: $a>0$ and $ac-b^2>0$.

## Facts
- $A^TA$ is always positive semidefinite, because $x^TA^TAx=\|Ax\|^2\ge0$. If the columns of $A$ are independent, it is positive definite.
- Covariance matrices are always positive semidefinite.
- **Max of $x^TAx$ when $\|x\|=1$ is the largest eigenvalue.** The minimum is the smallest. The best $x$ is the matching eigenvector.

:::example Write the matrix
$3x^2+4xy+6y^2$ → $A=\begin{pmatrix}3&2\\2&6\end{pmatrix}$. $3>0$ and $18-4=14>0$, so positive definite. Eigenvalues: $\lambda^2-9\lambda+14=0$, that is 7 and 2. On the unit circle the largest value is 7.
:::
???
Q nat 2 = 3
Find the maximum of $x^TAx$ with $x^Tx=1$ and $A=\begin{pmatrix}2&1\\1&2\end{pmatrix}$.
> Eigenvalues are 3 and 1. The maximum is 3.
%% 3
Q mcq 1
$\begin{pmatrix}1&3\\3&2\end{pmatrix}$ is
- positive definite
- positive semidefinite
- negative definite
* indefinite
> Determinant $=2-9=-7<0$, so the eigenvalues have opposite signs.
Q msq 2
$A$ is any real $m\times n$ matrix. Which are always true?
* $A^TA$ is symmetric
* All eigenvalues of $A^TA$ are $\ge0$
- $A^TA$ is invertible
* $A^TA+I$ is invertible
> Adding $I$ moves every eigenvalue to at least 1. This is why ridge regression always has a solution.

@@ la-svd | LA | Singular value decomposition (SVD) | 90
@why SVD works for every matrix. It connects rank, eigenvalues and PCA.
@videos s4V2sN3nduI,X-GalTk_j08,bZZ2UfJMIuA
@book strang|Chapter 7
@book mml|Chapter 4
## The idea
Every matrix, square or not, does three simple things: **rotate, stretch, rotate.**

$$A=U\Sigma V^T$$

{{fig:svd}}

- $V$ ($n\times n$, orthogonal): input directions
- $\Sigma$ ($m\times n$, diagonal): stretches $\sigma_1\ge\sigma_2\ge\dots\ge0$, the **singular values**
- $U$ ($m\times m$, orthogonal): output directions

## How to find it
1. Compute $A^TA$. It is symmetric.
2. Its eigenvalues are $\sigma_i^2$. So $\sigma_i=\sqrt{\lambda_i(A^TA)}$.
3. Its unit eigenvectors are the columns of $V$.
4. $u_i=\dfrac{Av_i}{\sigma_i}$ for $\sigma_i>0$.

## Facts to remember
- Rank = number of non-zero singular values.
- $\sum\sigma_i^2$ = sum of squares of all entries of $A$ (squared Frobenius norm).
- $\sigma_1=\max_{\|x\|=1}\|Ax\|$
- $|\det A|=\prod\sigma_i$ for a square matrix.
- For a symmetric matrix, $\sigma_i=|\lambda_i|$. For positive semidefinite, $\sigma_i=\lambda_i$.
- An orthogonal matrix has all singular values equal to 1.
- **Best rank-$k$ approximation:** keep the $k$ largest singular values. The squared error is the sum of the squares you dropped.

:::example Quick singular values
$A=\begin{pmatrix}3&0\\4&5\end{pmatrix}$. $A^TA=\begin{pmatrix}25&20\\20&25\end{pmatrix}$ has eigenvalues 45 and 5. So $\sigma=\sqrt{45},\sqrt5$. Check: product $=\sqrt{225}=15=|\det A|$ ✓.
:::

:::example Rank one
$A=uu^T$ with $u=(1,2,3,4,5)$. The only non-zero singular value is $u^Tu=55$. This was a real GATE 2024 question.
:::
???
Q nat 2 = 25
The singular values of a $2\times2$ matrix are 3 and 4. Find the sum of squares of all its entries.
> $9+16=25$.
%% 25
Q nat 1 = 5
The eigenvalues of a symmetric matrix are $-5$, 2 and 1. Find its largest singular value.
> $|-5|=5$.
%% 5
Q mcq 1
A $4\times6$ matrix has singular values 7, 3, 0, 0. Its nullity is
- 2
- 3
* 4
- 0
> Rank 2, and nullity $=6-2=4$.
Q msq 2
Which are true for every real matrix $A$?
* It has an SVD
* $A$ and $A^T$ have the same non-zero singular values
- Its singular values equal its eigenvalues
* Its singular values are never negative
> Singular values equal eigenvalues only in special cases, such as symmetric positive semidefinite matrices.
