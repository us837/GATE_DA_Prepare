@@ GA
Q mcq 1
Choose the word that is closest in meaning to **frugal**.
- Generous
* Thrifty
- Fragile
- Hungry
> Frugal means careful with money.
Q mcq 1
Each of the players ______ given a new jersey before the match.
- were
- have
* was
- are
> "Each" takes a singular verb.
Q mcq 1
The ratio of boys to girls in a class is 3 : 2. If there are 45 students, how many girls are there?
- 15
* 18
- 27
- 30
> $45\times\frac25=18$.
%% 45*2/5==18
Q mcq 1
If $\log_{10}2=0.301$, the number of digits in $2^{50}$ is
- 15
* 16
- 17
- 50
> $50\times0.301=15.05$, so there are 16 digits.
%% len(str(2**50))==16
Q mcq 1
What comes next: 2, 6, 12, 20, 30, ?
- 36
- 40
* 42
- 44
> $n(n+1)$: $6\times7=42$.
Q mcq 2
Pipe A fills a tank in 6 hours and pipe B fills it in 4 hours. Pipe C empties the full tank in 12 hours. If all three are open, the empty tank fills in
- 2 hours
* 3 hours
- 4 hours
- 5 hours
> $\frac16+\frac14-\frac1{12}=\frac13$.
%% abs(1/(1/6+1/4-1/12)-3)<1e-9
Q mcq 2
"Unless it rains, the match will be played." The match was **not** played. Which conclusion must be true?
* It rained
- It did not rain
- The players were ill
- Nothing can be concluded
> Not rain ⇒ played. The match was not played, so it rained (modus tollens).
Q mcq 2
A shopkeeper marks an item 40% above cost and gives a 15% discount. The profit is
- 15%
* 19%
- 25%
- 21%
> $1.4\times0.85=1.19$.
%% abs(1.4*.85-1.19)<1e-9
Q mcq 2
Five friends P, Q, R, S, T sit in a row. P is at the left end. T is exactly in the middle. Q is next to T on the right. S is not at an end. Who sits at the right end?
- Q
* R
- S
- Cannot be decided
> P _ T Q _. S is not at an end, so S is second. R is last.
%% {p[4] for p in itertools.permutations("PQRST") if p[0]=="P" and p[2]=="T" and p[3]=="Q" and p[1]=="S"}=={"R"}
Q mcq 2
A $5\times5\times5$ cube is painted on the outside and cut into unit cubes. How many unit cubes have no paint?
- 8
- 25
* 27
- 54
> $(5-2)^3=27$.
@@ PS
Q mcq 1
Two events have $P(A)=0.6$, $P(B)=0.5$ and $P(A\cup B)=0.8$. $A$ and $B$ are
- mutually exclusive
* independent
- complementary
- neither independent nor able to occur together
> $P(A\cap B)=0.3=0.6\times0.5$.
%% abs(.6+.5-.8-.3)<1e-9
Q mcq 1
$X$ is a Poisson random variable with $P(X=0)=e^{-2}$. The standard deviation of $X$ is
- 2
* $\sqrt2$
- 4
- $e^{-2}$
> $\lambda=2$ is the variance.
@@ LA
Q mcq 1
$A$ is a $3\times3$ matrix with eigenvalues 1, 2 and 4. The determinant of $A^{-1}$ is
- 8
- 7
* $\frac18$
- $\frac17$
> $\det A=8$.
@@ CO
Q mcq 1
$\displaystyle\lim_{x\to0}\frac{\tan 5x}{\sin 2x}$ equals
- 1
- $\frac25$
* $\frac52$
- 10
> For small $x$, $\tan5x\approx5x$ and $\sin2x\approx2x$.
%% abs(tan(5e-6)/sin(2e-6)-2.5)<1e-4
@@ PD
Q mcq 1
What does this print?
~~~
x = [1, 2, 3]
y = x
y = y + [4]
print(len(x), len(y))
~~~
- 4 4
* 3 4
- 3 3
- 4 3
> `y + [4]` makes a **new** list. (`y += [4]` would change both.)
Q mcq 1
Which data structure is normally used to run breadth-first search?
- Stack
* Queue
- Hash table
- Heap
> FIFO order gives level by level.
@@ DB
Q mcq 1
Which SQL clause is used to remove duplicate rows from a result?
- UNIQUE KEY
- GROUP
* DISTINCT
- HAVING
> `SELECT DISTINCT`.
Q mcq 1
A sales analyst fixes `Year = 2026` in a cube with dimensions Year, City and Product and looks at the remaining two-dimensional table. This operation is
- roll-up
- pivot
- drill-down
* slice
> One value of one dimension is fixed.
@@ ML
Q mcq 1
Which model has the highest bias on data with a curved (quadratic) pattern?
* Straight-line regression
- Quadratic regression
- 1-nearest neighbour
- A fully grown decision tree
> A straight line cannot bend.
Q mcq 1
In logistic regression with $w^Tx+b=0$ at a point, the predicted probability of class 1 is
- 0
- 1
* 0.5
- not defined
> $\sigma(0)=0.5$.
@@ AI
Q mcq 1
$h_1$ and $h_2$ are admissible and $h_1(n)\le h_2(n)$ for every state. For A*, it is usually better to use
- $h_1$
* $h_2$
- $h_1+h_2$
- $h=0$
> $h_2$ dominates: it is closer to the truth and still never too high.
Q mcq 1
Which sentence means "Every robot has a battery"?
- $\forall x\,(Robot(x)\wedge\exists y\,(Battery(y)\wedge Has(x,y)))$
* $\forall x\,(Robot(x)\Rightarrow\exists y\,(Battery(y)\wedge Has(x,y)))$
- $\exists y\,\forall x\,(Robot(x)\wedge Has(x,y))$
- $\exists x\,(Robot(x)\Rightarrow\exists y\,Has(x,y))$
> $\forall$ goes with $\Rightarrow$. $\exists$ goes with $\wedge$.
@@ PS
Q msq 1
$X\sim N(5,4)$ (mean 5, variance 4). Which statements are true?
* $P(X>5)=0.5$
* $\frac{X-5}2$ is standard normal
- $\frac{X-5}4$ is standard normal
* The median of $X$ is 5
> Divide by the standard deviation 2, not the variance.
@@ LA
Q msq 1
$u=(1,2,2)$ and $A=uu^T$. Which statements are true?
* $A$ has rank 1
* The trace of $A$ is 9
- $A$ is invertible
* $u$ is an eigenvector of $A$
> $Au=u(u^Tu)=9u$.
@@ PD
Q msq 1
Which sorting algorithms are stable in their standard form?
* Merge sort
* Insertion sort
- Quicksort
* Bubble sort
> Quicksort's swaps can change the order of equal items.
@@ DB
Q msq 1
Which statements about keys are true?
* A relation can have more than one candidate key
- A primary key value can be NULL
* A foreign key may refer to a key in the same table
* Every candidate key is also a super key
> Entity integrity: the primary key is never NULL.
@@ ML
Q msq 1
Which methods are unsupervised?
* k-means
* PCA
- LDA (linear discriminant analysis)
* Hierarchical clustering
> LDA needs class labels.
@@ AI
Q msq 1
Which are true for $\alpha$–$\beta$ pruning?
* It returns the same root value as minimax
- It needs a heuristic that is admissible
* A better move order gives more pruning
- It changes the best move to a faster one
> It only skips branches that cannot matter.
@@ PS
Q nat 1 = 0.6
$P(A)=0.5$, $P(B\mid A)=0.6$ and $P(B\mid A^c)=0.4$. Find $P(A\mid B)$. (one decimal)
> $\frac{0.3}{0.3+0.2}=0.6$.
%% .3/.5
@@ CO
Q nat 1 = 6
$f(x)=x^3$. Find $f'''(0)$. (answer in integer)
> $f'''=6$.
%% 6
@@ PD
Q nat 1 = 6
Bubble sort is used to sort `[4, 3, 2, 1]`. How many swaps are made? (answer in integer)
> All 6 pairs are inversions.
%% inv([4,3,2,1])
@@ DB
Q nat 1 = 9
R(A,B) has 9 rows and S(B,C) has 5 rows. B is the primary key of S, and R.B is a NOT NULL foreign key that refers to S. How many rows does $R\bowtie S$ have? (answer in integer)
> Each row of R matches exactly one row of S.
%% 9
@@ ML
Q nat 1 = 0.8
A classifier has TP = 40, FP = 10, FN = 10 and TN = 40. Find the $F_1$ score. (one decimal)
> $P=R=0.8$, so $F_1=0.8$.
%% 80/100
@@ AI
Q nat 1 = 8
Binary variables: X has no parents, Y has parent X, Z has parents X and Y, and W has no parents. How many independent parameters does this Bayesian network need? (answer in integer)
> $1+2+4+1=8$.
%% 8
Q nat 1 = 5
A MAX root has two MIN children with leaves (5, 8) and (3, 9). Find the minimax value. (answer in integer)
> $\max(5,3)=5$.
%% 5
@@ PS
Q mcq 2
$X$ and $Y$ are independent and uniform on $(0,1)$. $P(X+Y\le\frac12)$ is
- $\frac12$
- $\frac14$
* $\frac18$
- $\frac1{16}$
> Triangle with legs $\frac12$: area $\frac12\cdot\frac12\cdot\frac12=\frac18$.
Q mcq 2
The number of emails in an hour is Poisson with mean 2. What is the probability of exactly 1 email in 30 minutes?
- $2e^{-2}$
* $e^{-1}$
- $e^{-2}$
- $\frac12e^{-1}$
> For 30 minutes $\lambda=1$, so $\frac{1\cdot e^{-1}}{1!}=e^{-1}$.
Q mcq 2
A sample of 9 values from a normal population gives $\bar x=21$ and $s=3$. To test $H_0:\mu=19$ when $\sigma$ is unknown, the statistic and its degrees of freedom are
- $t=2$, 9
* $t=2$, 8
- $z=2$, none
- $t=0.67$, 8
> $\frac{21-19}{3/\sqrt9}=2$, df $=n-1=8$.
%% (21-19)/(3/3)==2
@@ LA
Q mcq 2
$A=\begin{pmatrix}2&1\\1&2\end{pmatrix}$. Which matrix is $A^{10}$?
* $\frac12\begin{pmatrix}3^{10}+1&3^{10}-1\\3^{10}-1&3^{10}+1\end{pmatrix}$
- $\begin{pmatrix}2^{10}&1\\1&2^{10}\end{pmatrix}$
- $\frac12\begin{pmatrix}3^{10}-1&3^{10}+1\\3^{10}+1&3^{10}-1\end{pmatrix}$
- $3^{10}I$
> Eigenvalues 3 with $(1,1)$ and 1 with $(1,-1)$. Test with power 1: $\frac12(3+1)=2$ ✓ and $\frac12(3-1)=1$ ✓.
%% matpow([[2,1],[1,2]],10)==[[(3**10+1)//2,(3**10-1)//2],[(3**10-1)//2,(3**10+1)//2]]
@@ PD
Q mcq 2
What does this print?
~~~
def f(s):
    if len(s) <= 1:
        return s
    return f(s[1:]) + s[0]
print(f("GATE"))
~~~
- GATE
* ETAG
- EGAT
- ATEG
> The first letter goes to the end each time, so the string is reversed.
%% "GATE"[::-1]=="ETAG"
Q mcq 2
An algorithm has $T(n)=2T(n/2)+n^2$. Its running time is
- $O(n\log n)$
* $O(n^2)$
- $O(n^2\log n)$
- $O(n^3)$
> $d=2>\log_22=1$, so $O(n^2)$.
@@ DB
Q mcq 2
R(A,B,C,D) has the functional dependencies A→B, B→C and C→D. It is broken into R1(A,B), R2(B,C) and R3(C,D). The decomposition is
* lossless and dependency preserving, and each part is in BCNF
- lossless but not dependency preserving
- lossy but dependency preserving
- lossy and not in 3NF
> Each common attribute is a key of the next part, and every FD lives inside one part.
@@ ML
Q mcq 2
A node has 8 positive and 8 negative examples. Split 1 gives (8+, 4−) and (0+, 4−). Split 2 gives (6+, 2−) and (2+, 6−). Using information gain (entropy of 1:2 = 0.918, entropy of 1:3 = 0.811),
* Split 1 is better
- Split 2 is better
- both are equal
- neither gives any gain
> Split 1: $1-\frac{12}{16}(0.918)=0.311$. Split 2: $1-0.811=0.189$.
%% 1-.75*.9183>1-.8113
@@ AI
Q mcq 2
Which formula is a tautology?
- $(p\Rightarrow q)\Rightarrow(\neg p\Rightarrow\neg q)$
* $((p\Rightarrow q)\wedge(q\Rightarrow r))\Rightarrow(p\Rightarrow r)$
- $(p\vee q)\Rightarrow p$
- $p\Rightarrow(p\wedge q)$
> The chain rule for implications is always valid.
%% all((not(((not p) or q) and ((not q) or r))) or ((not p) or r) for p in (0,1) for q in (0,1) for r in (0,1))
@@ PS
Q msq 2
$X$ and $Y$ are random variables with $\operatorname{Var}(X)=\operatorname{Var}(Y)=1$ and correlation $0.5$. Which statements are true?
* $\operatorname{Var}(X+Y)=3$
* $\operatorname{Var}(X-Y)=1$
* $\operatorname{Cov}(X+Y,\,X-Y)=0$
- $X$ and $Y$ are independent
> $1+1\pm2(0.5)$. The third equals $\operatorname{Var}X-\operatorname{Var}Y=0$.
@@ LA
Q msq 2
$A$ is a $4\times3$ real matrix with independent columns. Which statements are always true?
* $A^TA$ is invertible
- $AA^T$ is invertible
* $Ax=0$ has only the solution $x=0$
* $P=A(A^TA)^{-1}A^T$ has trace 3
> $AA^T$ is $4\times4$ with rank 3.
@@ CO
Q msq 2
$f(x)=x^3-12x$ on $[-3,5]$. Which statements are true?
* The minimum value is $-16$
- The maximum value is $16$
* The maximum is at $x=5$
* $f$ has an inflection point at $x=0$
> $f(-3)=9$, $f(-2)=16$, $f(2)=-16$, $f(5)=65$.
%% max((x/10)**3-1.2*x for x in range(-30,51))==65
@@ PD
Q msq 2
Keys 15, 11, 27, 8, 12 are inserted in this order into a table of size 7 with $h(k)=k\bmod7$ and linear probing. Which statements are true?
* 15 and 8 have the same hash value
* 8 is stored at index 2
* 12 is stored at index 5
- 27 is stored at index 5
> 15→1, 11→4, 27→6, 8→1 is full→2, 12→5.
%% (lambda T:[([T.__setitem__(next(i%7 for i in range(k%7,k%7+7) if i%7 not in T),k)] ) for k in (15,11,27,8,12)] and (T[2]==8 and T[5]==12 and T[6]==27))({})
Q msq 2
Consider this Python code. Which statements are true after it runs?
~~~
a = {1, 2, 3, 4}
b = {3, 4, 5}
c = a - b
d = a ^ b
~~~
* `c == {1, 2}`
* `d == {1, 2, 5}`
- `len(a | b) == 7`
* `c <= d` is `True`
> The union has 5 items. `<=` checks for a subset.
%% ({1,2,3,4}-{3,4,5}=={1,2}) and ({1,2,3,4}^{3,4,5}=={1,2,5})
@@ DB
Q msq 2
Table T(id, dept, sal) has rows (1, A, 10), (2, A, 20), (3, B, 20), (4, B, NULL). Which statements are true?
* `SELECT COUNT(sal) FROM T` returns 3
* `SELECT AVG(sal) FROM T WHERE dept = 'B'` returns 20
- `SELECT * FROM T WHERE sal <> 20` returns 2 rows
* `SELECT dept FROM T GROUP BY dept HAVING MAX(sal) = 20` returns 2 rows
> For id 4, `NULL <> 20` is UNKNOWN, so only id 1 is returned.
@@ ML
Q msq 2
A hard-margin linear SVM is trained on (0,0) with label $-1$ and (2,0), (3,1) with label $+1$. Which statements are true?
* The boundary is $x_1=1$
* The width of the street is 2
- (3,1) is a support vector
* $w=(1,0)$ and $b=-1$
> The closest pair is (0,0) and (2,0). At (3,1): $w^Tx+b=2>1$, so it is not on the edge.
@@ PS
Q nat 2 = 0.5 ~0.005
$X$ is uniform on $(0,2)$ and, given $X=x$, $Y$ is uniform on $(0,x)$. Find $E[Y]$. (one decimal)
> $E[Y]=E[X/2]=\frac12$.
%% .5
Q nat 2 = 0.33 ~0.01
$X$ has the PDF $f(x)=2x$ on $(0,1)$. Find $P(X\le\frac12\mid X\le\frac{\sqrt3}2)$. (two decimals)
> $F(x)=x^2$. $\frac{1/4}{3/4}=\frac13$.
%% 1/3
Q nat 2 = 14
A fair coin is tossed again and again until three heads appear **in a row**. Find the expected number of tosses. (answer in integer)
> $E_n=2E_{n-1}+2$: $E_1=2$, $E_2=6$, $E_3=14$.
%% 2*(2*(2)+2)+2
@@ LA
Q nat 2 = 6
Find the sum of squares of the singular values of $\begin{pmatrix}1&2\\0&1\end{pmatrix}$. (answer in integer)
> It equals the sum of squares of the entries: $1+4+0+1=6$.
%% 6
Q nat 2 = 3
For which value of $k$ does the system $x+y+z=2,\ x+2y+3z=5,\ 2x+3y+4z=4+k$ have infinitely many solutions? (answer in integer)
> Row 3 on the left is row 1 + row 2. So $4+k=7$.
%% 3
@@ CO
Q nat 2 = 4
The function $f(x)=x+\frac4x$ for $x>0$ has a minimum value of ______. (answer in integer)
> $f'=1-\frac4{x^2}=0$ gives $x=2$ and $f(2)=4$.
%% min(x/100+400/x for x in range(1,1000))
@@ PD
Q nat 2 = 25
How many times is `count` increased?
~~~
count = 0
n = 5
for i in range(n):
    j = n
    while j > 0:
        count += 1
        j = j - 1
~~~
> 5 outer × 5 inner.
%% 25
Q nat 2 = 7
Directed weighted edges: S→A (4), S→B (1), B→A (2), A→C (1), B→C (5), C→T (3). Find the shortest distance from S to T. (answer in integer)
> S→B→A→C→T: $1+2+1+3=7$.
%% 7
@@ DB
Q nat 2 = 3
R(A,B,C,D) has the functional dependencies AB→C, C→D and D→A. How many candidate keys does R have? (answer in integer)
> B is on no right side. AB, BC and BD are keys.
%% nkeys("ABCD",["AB>C","C>D","D>A"])
Q nat 2 = 2
Table Emp(id, mgr, sal) has rows (1, NULL, 90), (2, 1, 50), (3, 1, 95), (4, 2, 60). How many rows does this query return? (answer in integer)
~~~
SELECT e.id FROM Emp e, Emp m
WHERE e.mgr = m.id AND e.sal > m.sal
~~~
> Employee 3 (95 > 90) and employee 4 (60 > 50). Employee 1 has a NULL manager, so it never matches.
%% 2
@@ ML
Q nat 2 = 37
A fully connected network has 4 inputs, one hidden layer with 5 neurons and an output layer with 2 neurons. The hidden and output neurons have biases. How many trainable parameters are there? (answer in integer)
> $(4\times5+5)+(5\times2+2)=25+12=37$.
%% 37
Q nat 2 = 6.4 ~0.01
The points 1, 2, 3, 8, 9, 10 are clustered with k-means, $k=2$ and starting centres 1 and 2. After the **first** assignment and update, what is the larger centre? (one decimal)
> Point 1 goes to centre 1. All the others are nearer to 2. New centre $=\frac{2+3+8+9+10}5=6.4$.
%% 32/5
Q nat 2 = 75
The covariance matrix of a two-feature data set is $\begin{pmatrix}4&2\\2&4\end{pmatrix}$. What percentage of the total variance does the first principal component explain? (answer in integer)
> Eigenvalues are 6 and 2. $6/8=75\%$.
%% 75
@@ AI
Q nat 2 = 0.35 ~0.01
In the network $R\to W\leftarrow S$, $P(R)=0.2$ and $P(S)=0.5$. Also $P(W\mid R,S)=1$, $P(W\mid R,\neg S)=0.8$, $P(W\mid\neg R,S)=0.8$ and $P(W\mid\neg R,\neg S)=0.05$. Find $P(R\mid W)$. (two decimals)
> Joint with $R$: $0.2(0.5\cdot1+0.5\cdot0.8)=0.18$. With $\neg R$: $0.8(0.5\cdot0.8+0.5\cdot0.05)=0.34$. $\frac{0.18}{0.52}=0.346$.
%% .18/.52
