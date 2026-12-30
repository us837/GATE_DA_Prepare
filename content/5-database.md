@@ db-er | DB | ER model | 60
@why "Minimum number of tables needed" is a common question. The rules below solve it.
@videos gbVev8RuZLg,WEo3g6Ir-vA,QP1w30bgcH0,Nxdq8RZ7Ayg
@ncert lecs108|Class 12 CS, Ch 8: Database Concepts
@book korth|Chapter 6
## The idea
Before making tables, draw the real world.

{{fig:er}}

- **Entity** (rectangle): a thing, like Student
- **Attribute** (oval): a fact about it, like Name. The key is underlined.
- **Relationship** (diamond): a link, like Enrols

Special attributes: **multivalued** (double oval, like phone numbers), **derived** (dashed oval, like age), **composite** (name = first + last).

**Weak entity** (double rectangle): has no key of its own. It needs its owner. Example: Room number needs a Building.

**Cardinality:** 1:1, 1:N, M:N. **Total participation** (double line): every entity must take part.

## From ER to tables
| Part | What to do |
|---|---|
| Strong entity | 1 table |
| Weak entity | 1 table. Key = owner key + partial key |
| M:N relationship | **1 extra table.** Key = both keys together |
| 1:N relationship | No extra table. Put the key of the "1" side into the "N" side |
| 1:1 relationship | No extra table. Put a foreign key on either side (best on the total side) |
| Multivalued attribute | **1 extra table** |
| Composite attribute | Store only the simple parts |
| Derived attribute | Usually not stored |

If a 1:1 relationship has **total participation on both sides**, one single table can be enough.

:::example GATE 2026 style
Entities E1 and E2, M:N relationship, E2 has one multivalued attribute. Tables: E1, E2, relationship, multivalued attribute = **4**.
:::
???
Q nat 2 = 5
An ER diagram has three strong entities A, B, C. A–B is M:N. B–C is 1:N. A has one multivalued attribute. What is the minimum number of tables?
> 3 entities + 1 for M:N + 1 for multivalued = 5. The 1:N needs none.
%% 5
Q mcq 1
In a 1:N relationship Department–Employee (one department has many employees), the foreign key goes in
- Department
* Employee
- a new table only
- both tables
> The N side stores the key of the 1 side.
Q msq 1
Which are true about a weak entity set?
* It has a partial key (discriminator)
* It has total participation in its identifying relationship
- It can exist without its owner
- Its key is only its own attributes
> Its primary key includes the owner's key.

@@ db-keys | DB | Relational model, keys and integrity constraints | 60
@why Keys are needed for normal forms. Foreign key rules are asked directly.
@videos mMxjKFiIKxs,UyqpQ3D2yCw,DM2lAomoDrg,QQqGfScdlzA
@ncert lecs108|Class 12 CS, Ch 8: Database Concepts
@book korth|Chapter 2
## Words
A **relation** is a table. A **tuple** is a row. **Degree** = number of columns. **Cardinality** = number of rows. In theory a relation has no duplicate rows and no row order.

## Keys
- **Super key:** any set of columns that identifies a row.
- **Candidate key:** a super key with nothing extra (minimal).
- **Primary key:** the candidate key you choose. Never NULL.
- **Foreign key:** a column that points to a key in another table (or the same table).

A prime attribute is one that is part of **some** candidate key.

**Counting super keys:** with $n$ attributes and one candidate key of size $k$: $2^{n-k}$. With two candidate keys use inclusion–exclusion.

## Integrity constraints
| Constraint | Rule |
|---|---|
| Domain | Value must have the right type |
| Entity integrity | Primary key is unique and not NULL |
| Referential integrity | A foreign key value must exist in the parent, or be NULL |

{{fig:fk}}

| Action | Can it break the foreign key? |
|---|---|
| Insert in parent | No |
| Delete from parent | **Yes** |
| Insert in child | **Yes** |
| Delete from child | No |

When a parent is deleted: `RESTRICT` / `NO ACTION` stops it, `CASCADE` deletes the children too, `SET NULL` puts NULL.

:::example Counting super keys
R(A,B,C,D), candidate keys A and BC. Contains A: $2^3=8$. Contains BC: $2^2=4$. Contains both: $2^1=2$. Total $8+4-2=10$.
:::
???
Q nat 2 = 16
R has 6 attributes and only one candidate key, which has 2 attributes. How many super keys does R have?
> $2^{6-2}=16$.
%% 16
Q nat 2 = 12
R(A,B,C,D) has candidate keys A and B. How many super keys?
> $8+8-4=12$.
%% 12
Q msq 1
Table S has a foreign key to table R. Which operations can violate it?
- Insert into R
* Delete from R
* Insert into S
- Delete from S
> Children need parents. Removing a parent or adding a child is risky.
Q mcq 1
Which is always true?
- Every super key is a candidate key
* Every candidate key is a super key
- A table has only one candidate key
- A foreign key can never be NULL
> A candidate key is a minimal super key.

@@ db-ra | DB | Relational algebra and tuple calculus | 100
@why These show the logic behind SQL. Expect one tracing question.
@videos 4YilEjkNPrQ,jRxEjmjIIFs,lbvCaETL2FI,SnsrohgiPo0
@book korth|Chapters 2 and 27
## Basic operators
| Symbol | Name | Does |
|---|---|---|
| $\sigma_{cond}(R)$ | Select | Keeps rows that match |
| $\pi_{A,B}(R)$ | Project | Keeps columns and **removes duplicates** |
| $R\times S$ | Cross product | Every row with every row: $\lvert R\rvert\cdot\lvert S\rvert$ |
| $R\cup S,\ R\cap S,\ R-S$ | Set operations | Need the same columns |
| $\rho$ | Rename | Changes a name |

## Joins
{{fig:joins}}

- **Natural join $\bowtie$:** match on **all** columns with the same name, keep one copy. If there is no common column, it becomes the cross product.
- **Theta join $\bowtie_\theta$:** cross product, then select.
- **Outer joins:** also keep rows with no match and fill with NULL.

If the join is on S's key: $|R\bowtie S|\le|R|$. If the column in R is also a not-NULL foreign key to S, it is exactly $|R|$.

## Division: the word "all"
$R(x,y)\div S(y)$ gives each $x$ that is paired with **every** $y$ in $S$.

$$R\div S=\pi_x(R)-\pi_x\big((\pi_x(R)\times S)-R\big)$$

:::example Division
Takes = {(Asha,ML), (Asha,DB), (Ravi,ML)}, Courses = {ML, DB}. Takes ÷ Courses = {Asha}. Only Asha takes all.
:::

## Tuple relational calculus (TRC)
You say **what** you want, not how to get it.

$$\{t\mid t\in Student\wedge t.marks>80\}$$

- $\exists$: there is at least one
- $\forall$: for all
- "Students who take some course": $\{t\mid t\in S\wedge\exists u\in Takes\,(u.id=t.id)\}$

A **safe** expression gives a finite result. $\{t\mid\neg(t\in R)\}$ is unsafe. Relational algebra and **safe** TRC have the same power.
???
Q nat 1 = 12
R has 3 rows and S has 4 rows. They share no column names. How many rows does $R\bowtie S$ have?
> With no common column it is the cross product: 12.
%% 12
Q nat 2 = 3
R(A,B) = {(1,2),(2,3),(3,2)}, S(B,C) = {(2,5),(2,6),(4,7)}. How many rows does $\pi_{A,B}(R\bowtie S)\cup\{(9,9)\}$ have?
> Join: (1,2,5),(1,2,6),(3,2,5),(3,2,6). Project to (1,2),(3,2). Add (9,9): 3 rows.
%% len({(a,b) for a,b in [(1,2),(2,3),(3,2)] for b2,c in [(2,5),(2,6),(4,7)] if b==b2}|{(9,9)})
Q mcq 1
"Find customers who have an account at **every** branch" is written most directly with
- union
- projection
* division
- outer join
> Every/all means division.
Q msq 2
Which are always true?
* $\sigma_{c_1}(\sigma_{c_2}(R))=\sigma_{c_2}(\sigma_{c_1}(R))$
* $\pi_A(R\cup S)=\pi_A(R)\cup\pi_A(S)$
- $\pi_A(R-S)=\pi_A(R)-\pi_A(S)$
* $R\cap S=R-(R-S)$
> Take R={(1,a)}, S={(1,b)}. Left gives {1}, right gives the empty set.

@@ db-sql1 | DB | SQL: select, group by, joins | 100
@why SQL appears every year. Learn the order in which a query runs.
@videos _yog7h4BokQ,wP2giPPgwqI,apNmMWgFFRg,iPEmGpI3OGU
@ncert lecs109|Class 12 CS, Ch 9: Structured Query Language
@book korth|Chapter 3
## How a query runs
You write `SELECT` first, but it runs almost last:

{{fig:sqlorder}}

- `WHERE` filters **rows** (before grouping). No aggregate functions allowed.
- `HAVING` filters **groups** (after grouping).

## Aggregates
`COUNT, SUM, AVG, MIN, MAX`.

- `COUNT(*)` counts all rows. `COUNT(col)` skips NULL. `COUNT(DISTINCT col)` counts different non-NULL values.
- All the others also ignore NULL.
- With `GROUP BY`, each selected column must be in `GROUP BY` or inside an aggregate.

## Joins
~~~
SELECT s.name, d.dname
FROM student s JOIN dept d ON s.did = d.did;

SELECT d.dname, COUNT(s.id)         -- departments with 0 students too
FROM dept d LEFT JOIN student s ON s.did = d.did
GROUP BY d.dname;
~~~

SQL **keeps duplicates** unless you write `DISTINCT`. But `UNION`, `INTERSECT`, `EXCEPT` remove them (`UNION ALL` keeps them).

## Other commands
- `CREATE, ALTER, DROP` → structure (DDL). `INSERT, UPDATE, DELETE, SELECT` → data (DML).
- `LIKE 'A%'` starts with A. `_` means exactly one character.
- `BETWEEN 5 AND 9` includes both ends.
- `ORDER BY x DESC` sorts from high to low.

:::example Departments with average above 50
~~~
SELECT dept, AVG(salary)
FROM emp
WHERE city = 'Pune'
GROUP BY dept
HAVING AVG(salary) > 50;
~~~
First keep Pune rows, then group, then keep the groups with a high average.
:::
???
Q nat 2 = 2
Table T(dept, sal): (A,10),(A,30),(B,20),(B,20),(C,50). How many rows are returned by `SELECT dept FROM T GROUP BY dept HAVING COUNT(*) > 1`?
> A and B have 2 rows each.
%% 2
Q nat 2 = 25
Column x of a table has the values 10, NULL, 20, 45. What does `AVG(x)` return?
> NULL is ignored: $75/3=25$.
%% 75/3
Q mcq 1
Which clause filters groups after aggregation?
- WHERE
* HAVING
- ORDER BY
- DISTINCT
> HAVING works on groups.
Q msq 2
Which are true?
* `UNION` removes duplicates
* `COUNT(*)` counts rows with NULL values
- `SELECT` removes duplicates by default
* `WHERE` is applied before `GROUP BY`
> SELECT keeps duplicates unless you use DISTINCT.

@@ db-sql2 | DB | SQL: subqueries, NULL, IN and EXISTS | 90
@why Nested queries are the harder 2-mark SQL questions.
@videos 9lLpe_detTY,wA9GJZcB618,0d419Vo2Po4,fh4yBn0oTaM
@book korth|Chapters 3 and 4
## Two kinds of subquery
**Simple:** the inner query runs once.

~~~
SELECT name FROM emp
WHERE sal > (SELECT AVG(sal) FROM emp);
~~~

**Correlated:** the inner query uses the outer row, so think of it as running **once for each outer row**.

~~~
SELECT e.name FROM emp e
WHERE e.sal > (SELECT AVG(x.sal) FROM emp x
               WHERE x.dept = e.dept);
~~~

People who earn more than the average **of their own department**.

## Set tests
| Test | True when |
|---|---|
| `x IN (Q)` | x is in the result |
| `x > ALL (Q)` | bigger than every value (true if Q is empty) |
| `x > ANY (Q)` | bigger than at least one value (false if Q is empty) |
| `EXISTS (Q)` | Q returns at least one row |

## The pattern "how many are above me?"
~~~
SELECT a.id FROM acc a
WHERE (SELECT COUNT(*) FROM acc b
       WHERE b.bal > a.bal) = 1;     -- exactly 1 value above: 2nd highest
~~~
To find the $n$-th highest distinct value, use `COUNT(DISTINCT b.bal) = n-1`.

## NULL and three-valued logic
A comparison with NULL is **UNKNOWN**. WHERE keeps only TRUE.

- `NULL = NULL` is UNKNOWN. Use `IS NULL`.
- UNKNOWN AND FALSE = FALSE. UNKNOWN OR TRUE = TRUE. NOT UNKNOWN = UNKNOWN.

:::mistake
`x NOT IN (1, 2, NULL)` never returns TRUE. One NULL in the list makes the whole result empty.
:::

:::example Count by hand
Balances 5, 5, 10, 15, 18. For each row count how many are above and below: 5 → (3,0), 5 → (3,0), 10 → (2,2), 15 → (1,3), 18 → (0,4). Rows with above ≥ below: 3. (GATE 2026)
:::
???
Q nat 2 = 2
sal values: 10, 20, 30, 40. How many rows are returned by `SELECT * FROM T WHERE sal > (SELECT AVG(sal) FROM T)`?
> The average is 25, so 30 and 40.
%% 2
Q nat 2 = 0
Table A has x = 1, 2, 3. Table B has y = 1, NULL. How many rows does `SELECT x FROM A WHERE x NOT IN (SELECT y FROM B)` return?
> For 2: `2<>1 AND 2<>NULL` is UNKNOWN. So nothing is returned.
%% 0
Q mcq 2
T(sal) = 10, 20, 20, 30. How many rows does this return: `SELECT * FROM T a WHERE 1 = (SELECT COUNT(DISTINCT b.sal) FROM T b WHERE b.sal > a.sal)`?
- 0
- 1
* 2
- 3
> The second highest distinct value is 20, and it appears twice.
%% sum(1 for a in [10,20,20,30] if len({b for b in [10,20,20,30] if b>a})==1)==2
Q msq 1
The subquery Q returns no rows. Which conditions are TRUE for x = 5?
* `x > ALL (Q)`
- `x > ANY (Q)`
- `EXISTS (Q)`
* `x NOT IN (Q)`
> "All of nothing" is true. "At least one of nothing" is false.

@@ db-nf | DB | Functional dependencies and normal forms | 120
@why Finding candidate keys and the normal form is asked every year.
@videos bSdvM_0hzgc,EGEwkad_llA,wTJjpH2RUcQ,Sabwow_e2-M
@ncert lecs108|Class 12 CS, Ch 8 (for keys)
@book korth|Chapter 7
## Functional dependency (FD)
$X\to Y$ means: if two rows have the same $X$, they must have the same $Y$. RollNo → Name.

**Closure $X^+$:** everything you can find from $X$. Start with $X$. If you have the left side of an FD, add the right side. Repeat.

{{fig:closure}}

## Find all candidate keys
1. Attributes that **never appear on a right side** must be in every key.
2. Take their closure. If it gives everything, that is the only key.
3. If not, add other attributes one by one and test.
4. **Then:** if an attribute of a found key appears on some right side, replace it by the left side of that FD and test again.

:::example Find the keys
R(A,B,C,D,E), FDs: A→BC, CD→E, E→A.

D is never on a right side, so D is in every key. $D^+=D$. Try AD: A→BC, CD→E ✓. ED: E→A ✓. CD: CD→E→A→B ✓. BD: ✗. Keys: **AD, ED, CD**.
:::

## Normal forms
| Form | Rule in simple words |
|---|---|
| 1NF | One value in each cell |
| 2NF | 1NF + no **part** of a candidate key decides a non-prime attribute |
| 3NF | For each $X\to A$: $X$ is a super key, **or** $A$ is prime |
| BCNF | For each non-trivial $X\to A$: $X$ is a super key |

{{fig:nf}}

**Quick facts:** any 2-attribute relation is in BCNF. If all attributes are prime, it is at least in 3NF. If every candidate key is a single attribute, it is at least in 2NF.

## Good decomposition
- **Lossless:** the common attributes are a super key of at least one part. $R_1\cap R_2\to R_1$ or $R_1\cap R_2\to R_2$. Always required.
- **Dependency preserving:** you can check every FD without a join.
- 3NF: you can always get both. BCNF: always lossless, but may **lose** some dependency.
???
Q nat 2 = 1
R(A,B,C,D) with A→B, B→C, C→D. How many candidate keys?
> A is never on a right side and $A^+=ABCD$. Only one key: A.
%% nkeys("ABCD",["A>B","B>C","C>D"])
Q nat 2 = 4
R(A,B,C,D) with AB→CD, C→A, D→B. How many candidate keys?
> AB, BC (C→A), AD (D→B) and CD. Total 4.
%% nkeys("ABCD",["AB>CD","C>A","D>B"])
Q mcq 2
R(A,B,C) with AB→C and C→B. The highest normal form is
- 1NF
- 2NF
* 3NF
- BCNF
> Keys: AB and AC. All attributes are prime, so 3NF. C is not a super key, so not BCNF.
%% nkeys("ABC",["AB>C","C>B"])==2
Q mcq 1
R(A,B,C) with A→B is split into R1(A,B) and R2(A,C). The decomposition is
* lossless
- lossy
- not possible
- lossless only if C→A
> The common attribute A is a key of R1.

@@ db-index | DB | File organisation and indexing (B+ tree) | 100
@why Order calculations and insertions in B+ trees are regular questions.
@videos E--yzX05_k8,vjrHiaIfOl8,B_AtCKnt2tc,BwUvgG29fPc
@book korth|Chapters 13 and 14
## How files sit on disk
Disk is read in **blocks**. Reading a block is slow, so we count block accesses.

- **Blocking factor** = records per block = $\lfloor\frac{\text{block size}}{\text{record size}}\rfloor$
- Blocks needed = $\lceil\frac{\text{records}}{\text{blocking factor}}\rceil$

| File type | Search cost ($b$ blocks) |
|---|---|
| Heap (no order) | $b/2$ on average, $b$ at worst |
| Sorted | $\lceil\log_2b\rceil$ |
| Hash | about 1, but only for `=`, not for ranges |

## Index = the index at the back of a book
| Index | File is sorted by | Entries |
|---|---|---|
| Primary | the key, on the ordering field | One per **block** (sparse) |
| Clustered | a non-key field | One per distinct value |
| Secondary | something else | One per **record** (dense) if on a key |

A file can have only one primary **or** clustered index, but many secondary indexes.

## B+ tree
{{fig:bplus}}

- All records are at the **leaf** level. Internal nodes only guide the search.
- Leaves are linked, so **range queries** are fast.
- All leaves are at the same depth, so it is always balanced.

**Order $p$** = the maximum number of child pointers in an internal node.

- Internal node: at most $p$ pointers and $p-1$ keys. At least $\lceil p/2\rceil$ pointers (the root needs only 2).
- To find $p$: $\;p\cdot(\text{pointer size})+(p-1)\cdot(\text{key size})\le\text{block size}$
- Leaf: $n\cdot(\text{key}+\text{record pointer})+\text{next pointer}\le\text{block size}$

:::example Find the order
Block 4096 bytes, pointer 10, key 11. $10p+11(p-1)\le4096$ → $21p\le4107$ → $p=195$. (GATE 2026)
:::

**Insertion:** put the key in the right leaf. If it is too full, split it and **copy** the middle key up. If an internal node is too full, split it and **move** the middle key up.

**B-tree vs B+ tree:** in a B-tree, records can also be in internal nodes, and no key is repeated. A B+ tree fits more keys in internal nodes, so it is shorter.
???
Q nat 2 = 34
Block size 512 bytes, key 9 bytes, block pointer 6 bytes. Find the maximum order $p$ of an internal B+ tree node.
> $6p+9(p-1)\le512$ → $15p\le521$ → $p=34$.
%% (512+9)//15
Q nat 2 = 1000
A file has 10000 records of 100 bytes. The block size is 1024 bytes and records do not cross blocks. How many blocks are needed?
> $\lfloor1024/100\rfloor=10$ records per block, so 1000 blocks.
%% ceil(10000/(1024//100))
Q mcq 1
Which is best for the query `age BETWEEN 20 AND 30`?
- Hash index on age
* B+ tree index on age
- No index
- Hash index on name
> Hashing destroys the order. B+ tree leaves are linked in order.
Q msq 2
Which are true for a B+ tree?
* All leaves are at the same level
* Leaf nodes are linked
- Record pointers are also stored in internal nodes
* A key can appear in both an internal node and a leaf
> Record pointers in internal nodes are a feature of the B-tree.

@@ db-data | DB | Data types and data transformation | 80
@why Min-max and z-score give quick numerical marks.
@videos lggqjmQzsGI,dj11rv65L0c,_IQRU6ZrPoI
@ncert kest104|Class 11 Statistics, Ch 4: Presentation of Data
@book han|Chapters 2 and 3
## Types of data
| Type | Meaning | Example | You can do |
|---|---|---|---|
| Nominal | Only names | Blood group | $=,\ne$ and mode |
| Ordinal | Names with order | Small, medium, large | also $<,>$ and median |
| Interval | Equal gaps, no true zero | °C, year | also $+,-$ and mean |
| Ratio | True zero | Height, price | also $\times,\div$ |

20°C is not "twice as hot" as 10°C. But 20 kg is twice 10 kg.

## Normalisation (scaling)
| Method | Formula | Result |
|---|---|---|
| Min-max | $\dfrac{x-min}{max-min}(b-a)+a$ | inside $[a,b]$; sensitive to outliers |
| Z-score | $\dfrac{x-\mu}\sigma$ | mean 0, SD 1 |
| Decimal scaling | $\dfrac x{10^j}$, smallest $j$ with all $\lvert x'\rvert<1$ | between $-1$ and 1 |

Why? Without scaling, "salary" (thousands) hides "age" (tens) in distance methods such as kNN and k-means.

## Discretisation (binning)
Turn numbers into groups.

- **Equal width:** each bin has the same range $\frac{max-min}{k}$. Outliers can leave bins empty.
- **Equal frequency (depth):** each bin has the same count.
- **Smoothing:** replace values by the bin mean, median, or the nearest bin boundary.

{{fig:bins}}

:::example Smoothing
Sorted: 4, 8, 15, 21, 21, 24, 25, 28, 34. Three equal-frequency bins: (4,8,15), (21,21,24), (25,28,34). Bin means: 9, 22, 29. By boundaries, the first bin becomes 4, 4, 15.
:::

## Sampling
- **Simple random**, with or without replacement
- **Stratified:** split into groups (strata) and sample from each. Good when some group is rare.
- **Cluster:** choose whole groups at random.
- **Systematic:** every $k$-th item.

## Compression
- **Lossless:** you get the exact data back (Huffman, run-length, ZIP).
- **Lossy:** you get something close (JPEG, PCA, wavelets). Smaller, but some detail is gone.
???
Q nat 1 = 0.6
Values range from 20 to 70. Find the min-max value of 50 on $[0,1]$. (one decimal)
> $30/50=0.6$.
%% .6
Q nat 2 = 0.48 ~0.005
Mean 96000 and standard deviation 21000. Find the z-score of 106000. (two decimals)
> $10000/21000=0.476$.
%% 10/21
Q mcq 1
T-shirt size (S, M, L, XL) is which type of attribute?
- Nominal
* Ordinal
- Interval
- Ratio
> It has an order, but the gaps are not numbers.
Q nat 2 = 13
Data ranges from 5 to 44. With 3 equal-width bins, what is the width of each bin?
> $39/3=13$.
%% 13

@@ db-dw | DB | Data warehouse, schemas, OLAP and measures | 90
@why Small topic, direct questions. Cuboid counting is popular.
@videos ot-2GXJXYMM,BLqE2EKiAy4,SzLwkYH6vmA,GHAtE0LGgpQ
@book han|Chapter 4
## The idea
Daily work (selling, booking) uses **OLTP** databases. A **data warehouse** collects old data from many places for analysis (**OLAP**).

| | OLTP | OLAP |
|---|---|---|
| Used for | Daily work | Analysis |
| Queries | Short, many updates | Long, mostly reading |
| Data | Current | Historical |
| Design | Normalised (ER) | Star or snowflake |

Warehouse data is subject-oriented, integrated, time-variant and non-volatile.

## Facts and dimensions
- **Fact table:** numbers you measure (sales, quantity) + foreign keys. Very long.
- **Dimension table:** describes who, what, where, when.

{{fig:star}}

| Schema | Shape |
|---|---|
| Star | One fact table, each dimension is one flat table. Fewer joins, some repetition |
| Snowflake | Dimensions are split (normalised) into more tables. Less repetition, more joins |
| Fact constellation (galaxy) | Several fact tables share dimensions |

## Concept hierarchy
From detail to summary: street → city → state → country. Day → month → quarter → year.

## OLAP operations on a cube
{{fig:cube}}

- **Roll-up:** less detail (city → country, or remove a dimension)
- **Drill-down:** more detail (year → month)
- **Slice:** fix one dimension (year = 2026)
- **Dice:** pick a smaller cube using two or more dimensions
- **Pivot:** rotate the view

## Counting cuboids
- $n$ dimensions, no hierarchy: $2^n$ cuboids.
- With $L_i$ levels in dimension $i$ (not counting "all"): $\prod(L_i+1)$.
- `GROUP BY CUBE(D1, D2)` with 3 and 2 values gives $(3+1)(2+1)=12$ rows (when all combinations exist).
- `GROUP BY ROLLUP(a, b, c)` gives 4 groupings: (a,b,c), (a,b), (a), ().

## Types of measures
| Type | Meaning | Examples |
|---|---|---|
| Distributive | Combine the parts' results directly | sum, count, min, max |
| Algebraic | From a **fixed number** of distributive measures | average = sum/count, standard deviation |
| Holistic | Needs all the data | median, mode, rank |
???
Q nat 2 = 60
A cube has 3 dimensions with 3, 4 and 2 hierarchy levels (not counting "all"). How many cuboids are there?
> $(3+1)(4+1)(2+1)=60$.
%% 60
Q mcq 1
Moving from sales by month to sales by year is
* roll-up
- drill-down
- slice
- pivot
> Less detail means roll-up.
Q mcq 1
Which measure is holistic?
- Count
- Average
- Maximum
* Median
> You cannot get the median from medians of the parts.
Q nat 2 = 20
Fact(D1, D2, val) has all combinations of 4 values of D1 and 3 values of D2. How many rows does `GROUP BY CUBE(D1, D2)` return?
> $(4+1)(3+1)=20$.
%% 20
