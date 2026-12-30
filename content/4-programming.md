@@ pd-py1 | PD | Python basics: types, slicing, functions | 100
@why Python output questions come every year. You must read code like the computer does.
@videos UrsmFxEIp5k,eF6nK5bSlmg,j2G68uQtOwM
@ncert kecs105|Class 11 Computer Science, Ch 5: Getting Started with Python
@ncert kecs106|Class 11 CS, Ch 6: Flow of Control
@ncert kecs107|Class 11 CS, Ch 7: Functions
@ncert kecs109|Class 11 CS, Ch 9: Lists
@book thinkpython|Chapters 1 to 11
## Main types
| Type | Example | Ordered? | Can change? |
|---|---|---|---|
| list | `[1, 2, 2]` | Yes | **Yes** |
| tuple | `(1, 2)` | Yes | No |
| str | `"abc"` | Yes | No |
| set | `{1, 2}` | No, no duplicates | **Yes** |
| dict | `{"a": 1}` | Keeps insertion order | **Yes** |

Things that cannot change are **immutable**. Dictionary keys and set members must be hashable: numbers, strings, and tuples of such things. A list cannot be a key.

## Slicing: `s[start:stop:step]`
`stop` is not included. Negative index counts from the end.

~~~
s = [10, 20, 30, 40, 50]
s[1:4]    # [20, 30, 40]
s[-2:]    # [40, 50]
s[::-1]   # [50, 40, 30, 20, 10]
s[::2]    # [10, 30, 50]
~~~

## Operators that trick people
| Code | Result | Note |
|---|---|---|
| `7 / 2` | `3.5` | always a float |
| `7 // 2` | `3` | floor |
| `-7 // 2` | `-4` | floor goes **down** |
| `-7 % 2` | `1` | sign follows the divisor |
| `2 ** 3 ** 2` | `512` | right to left |
| `[] or "x"` | `"x"` | `or` returns the first truthy value |
| `3 and 0` | `0` | `and` returns the first falsy value |

## List methods
`append(x)` adds one item. `extend(L)` adds each item of L. `insert(i, x)`, `pop()`, `remove(x)`, `sort()` change the list. **`sort()` returns `None`**; `sorted(L)` returns a new list.

## Sets
`A | B` union, `A & B` intersection, `A - B` difference, `A ^ B` in exactly one.

## Loops and comprehensions
~~~
[x*x for x in range(5) if x % 2 == 0]   # [0, 4, 16]
for i in range(3):
    ...
else:
    print("runs if there was no break")
~~~

:::example append vs extend
`A=[1,2]; A.append([3,4])` gives `[1, 2, [3, 4]]` (length 3). `A.extend([3,4])` gives `[1, 2, 3, 4]`.
:::
???
Q mcq 1
What does `print([1,2,3,4,5][-1:-4:-1])` print?
- `[5, 4, 3, 2]`
* `[5, 4, 3]`
- `[3, 4, 5]`
- `[]`
> Start at 5, go backwards, stop before index $-4$ (value 2).
%% [1,2,3,4,5][-1:-4:-1]==[5,4,3]
Q nat 1 = -4
What is the value of `-7 // 2` in Python?
> Floor of $-3.5$ is $-4$.
%% -7//2
Q nat 2 = 5
What does this print?
~~~
d = {}
for ch in "engineering":
    d[ch] = d.get(ch, 0) + 1
print(len(d))
~~~
> Different letters: e, n, g, i, r. That is 5.
%% len(set("engineering"))
Q msq 2
Which of these can be used as a dictionary key?
* `"abc"`
- `[1, 2]`
* `(1, 2)`
* `3.5`
> Lists are mutable, so they are not hashable.

@@ pd-py2 | PD | Python traps: references, scope, recursion | 90
@why This is where GATE hides its tricks. Four classic traps cover most questions.
@videos XYwJKFB8DUk,9bsK03SlmNM,x2H0RkClkEw
@ncert lecs101|Class 12 CS, Ch 1: Exception Handling in Python
@book thinkpython|Chapters 6 to 13
## Trap 1: two names, one object
`b = a` does **not** copy. Both names point to the same list.

{{fig:refs}}

~~~
a = [1, 2]
b = a          # same list
c = a[:]       # a new list (shallow copy)
b.append(3)
print(a, c)    # [1, 2, 3] [1, 2]
~~~

`==` compares values. `is` checks if it is the same object.

`[[0]*2]*3` makes three names for **one** inner list. Changing one row changes all. Use `[[0]*2 for _ in range(3)]`.

## Trap 2: changing vs reassigning inside a function
~~~
def f(x):
    x.append(9)   # changes the caller's list
    x = [0]       # only the local name moves
L = [1]
f(L); print(L)    # [1, 9]
~~~

## Trap 3: mutable default value
The default is created **once**, when the function is defined, and shared by all calls.

~~~
def add(v, lst=[]):
    lst.append(v)
    return lst
print(add(1))      # [1]
print(add(2))      # [1, 2]   <- surprise
~~~

## Trap 4: closures and scope
Names are looked up in this order: **L**ocal, **E**nclosing, **G**lobal, **B**uilt-in. An inner function remembers the variables of the function that made it. Each call of the outer function creates a **new** set.

## Recursion
Every recursive function needs a base case. To trace it, write the calls as a tree.

{{fig:rectree}}

:::example Count the calls
`fib(n)` returns n if n<2, else `fib(n-1)+fib(n-2)`. Calls: $C(n)=1+C(n-1)+C(n-2)$ with $C(0)=C(1)=1$. So $C(2)=3$, $C(3)=5$, $C(4)=9$.
:::

:::example Trace a GATE 2025 question
~~~
def f(a, b):
    if a == 0: return b
    if a % 2 == 1: return 2 * f((a-1)/2, b)
    return b + f(a-1, b)
~~~
f(15,10) = 2·f(7,10) = 4·f(3,10) = 8·f(1,10) = 16·f(0,10) = 160. Write each call on a new line and you will not get lost.
:::
???
Q mcq 2
What is printed?
~~~
a = [[0]*2]*2
a[0][0] = 5
print(a)
~~~
- `[[5, 0], [0, 0]]`
* `[[5, 0], [5, 0]]`
- `[[5, 5], [0, 0]]`
- `[[5, 5], [5, 5]]`
> Both rows are the same list object.
%% (lambda a:(a[0].__setitem__(0,5),a)[1])([[0]*2]*2)==[[5,0],[5,0]]
Q nat 2 = 15
How many calls in total are made for `f(5)`, including the first?
~~~
def f(n):
    if n < 2:
        return n
    return f(n-1) + f(n-2)
~~~
> $C(5)=1+C(4)+C(3)=1+9+5=15$.
%% (lambda c:c(c,5))(lambda c,n:1 if n<2 else 1+c(c,n-1)+c(c,n-2))
Q mcq 1
What is printed?
~~~
x = 10
def g():
    x = 20
g()
print(x)
~~~
* 10
- 20
- Error
- None
> The `x` inside `g` is a different, local name.
Q msq 2
After `a = [1, 2, 3]; b = a; c = list(a)`, which are true?
* `a is b`
- `a is c`
* `a == c`
* After `b.pop()`, `len(a)` is 2
> `c` is a new list with equal contents.

@@ pd-search | PD | Time complexity, linear and binary search | 80
@why Binary search and "how many comparisons" is a regular 1-mark question.
@videos 7dz8Iaf_weM,IR_S8BC8KI0,GnZ9ppr_zaI,nNabmfua14c
@ncert lecs106|Class 12 CS, Ch 6: Searching
@book clrs|Chapters 2 to 4
## Big-O: how the work grows
Keep only the fastest growing part and drop constants. $3n^2+10n+5$ is $O(n^2)$.

$$1<\log n<n<n\log n<n^2<n^3<2^n<n!$$

{{fig:bigo}}

- One loop to $n$: $O(n)$. Two nested loops: $O(n^2)$. Halving each time: $O(\log n)$.

## Linear search
Check one by one. Best 1, worst $n$, average $\frac{n+1}2$ (if present). Works on **any** data.

## Binary search
Works only on **sorted** data with direct access (an array). Look at the middle and throw away half.

{{fig:binsearch}}

~~~
def bs(a, x):
    lo, hi = 0, len(a) - 1
    while lo <= hi:
        mid = (lo + hi) // 2
        if a[mid] == x: return mid
        if a[mid] < x:  lo = mid + 1
        else:           hi = mid - 1
    return -1
~~~

Worst case comparisons with $n$ items: $\lfloor\log_2n\rfloor+1$. For $n=1000$ that is 10.

On a **linked list** binary search is not $O(\log n)$, because reaching the middle takes $O(n)$.

## Recurrences: the master theorem
For $T(n)=aT(n/b)+O(n^d)$, compare $d$ with $\log_ba$:

| Case | Answer |
|---|---|
| $d>\log_ba$ | $O(n^d)$ |
| $d=\log_ba$ | $O(n^d\log n)$ |
| $d<\log_ba$ | $O(n^{\log_ba})$ |

:::example Three common ones
- $T(n)=T(n/2)+O(1)$ → $O(\log n)$, binary search
- $T(n)=2T(n/2)+O(n)$ → $O(n\log n)$, merge sort
- $T(n)=T(n-1)+O(n)$ → $O(n^2)$, worst-case quicksort (not a master theorem form; add up $n+(n-1)+\dots$)
:::
???
Q nat 1 = 7
What is the largest number of middle elements checked by binary search in a sorted array of 100 items?
> $\lfloor\log_2100\rfloor+1=6+1=7$.
%% floor(log2(100))+1
Q mcq 1
$T(n)=4T(n/2)+n$ solves to
- $O(n)$
- $O(n\log n)$
* $O(n^2)$
- $O(n^2\log n)$
> $\log_24=2>1$, so $O(n^2)$.
Q nat 2 = 3
Binary search (with `mid=(lo+hi)//2`) looks for 23 in `[2, 5, 8, 12, 16, 23, 38, 56, 72, 91]`. How many middle elements are checked?
> Index 4 (16), then index 7 (56), then index 5 (23). Three checks.
%% (lambda a,x:next(c for c in [__import__('functools').reduce(lambda s,_:s if s[3] else ((lambda m:(s[0],s[1],s[2]+1,1) if a[m]==x else ((m+1,s[1],s[2]+1,0) if a[m]<x else (s[0],m-1,s[2]+1,0)))((s[0]+s[1])//2)),range(20),(0,len(a)-1,0,0))[2]]))([2,5,8,12,16,23,38,56,72,91],23)
Q msq 1
Binary search runs in $O(\log n)$ worst case on
* a sorted array in increasing order
* a sorted array in decreasing order (with the comparison reversed)
- an unsorted array
- a sorted singly linked list
> You need order and direct access to the middle.

@@ pd-lists | PD | Stacks, queues and linked lists | 75
@why Tracing a stack or queue is easy marks if you write every step.
@videos zwb3GmNAtFk,rUUrmGKYwHw,qp8u-frRAnU
@ncert lecs103|Class 12 CS, Ch 3: Stack
@ncert lecs104|Class 12 CS, Ch 4: Queue
@book clrs|Chapter 10
## The idea
{{fig:stackqueue}}

- **Stack: last in, first out (LIFO).** Like a pile of plates. `push`, `pop`, `top`. Used for function calls, undo, checking brackets, DFS.
- **Queue: first in, first out (FIFO).** Like a ticket line. `enqueue`, `dequeue`. Used for BFS and scheduling.
- **Deque:** add and remove at both ends.
- **Priority queue:** the smallest (or largest) comes out first. Usually a heap. Used in Dijkstra and A*.

## Linked list
Each node stores data and the address of the next node.

| Operation | Array | Singly linked list |
|---|---|---|
| Go to item $i$ | $O(1)$ | $O(n)$ |
| Insert at front | $O(n)$ | $O(1)$ |
| Insert after a known node | $O(n)$ | $O(1)$ |
| Insert at end | $O(1)$ usually | $O(n)$, or $O(1)$ with a tail pointer |
| Delete the last node | $O(1)$ | $O(n)$, even with a tail pointer |

A **doubly** linked list also stores the previous node, so deleting a known node is $O(1)$.

**Circular queue** in an array of size $n$: next position $=(i+1)\bmod n$.

## Expressions
- Infix `a+b`, prefix `+ab`, postfix `ab+`.
- **Evaluate postfix with a stack:** push numbers; on an operator pop two, calculate, push the result. The first popped is the **right** side.

:::example Postfix
`6 2 3 + - 3 8 2 / + *` → $2+3=5$; $6-5=1$; $8/2=4$; $3+4=7$; $1\times7=7$.
:::

:::example Reverse with a stack
Push 1, 2, 3 and pop all: 3, 2, 1. A queue made from **two stacks** works because reversing twice gives the original order.
:::
???
Q nat 2 = 14
Evaluate the postfix expression `5 1 2 + 4 * + 3 -`.
> $1+2=3$; $3\times4=12$; $5+12=17$; $17-3=14$.
%% 5+(1+2)*4-3
Q mcq 1
1, 2, 3, 4 are pushed in this order, and pops can happen at any time. Which pop order is **not** possible?
- 2, 1, 4, 3
- 4, 3, 2, 1
* 4, 1, 2, 3
- 1, 3, 2, 4
> If 4 comes out first, 1, 2, 3 are in the stack with 3 on top, so 3 must be next.
Q nat 2 = 2
A circular queue uses an array of size 6 (index 0 to 5). `rear` is at index 5 and 3 more items are added (there is space). At which index is `rear` now?
> $(5+3)\bmod6=2$.
%% 8%6
Q msq 1
Which are $O(1)$ in a singly linked list with only a head pointer?
* Insert at the front
* Delete the first node
- Delete the last node
- Find the middle node
> The last two need a walk through the list.

@@ pd-tree | PD | Trees and binary search trees | 90
@why "Given two traversals, find the third" is a classic. Practise it until it is automatic.
@videos I_JuQ5ayPmc,lFq5mYUWEBk,JnrbMQyGLiU,4r_XR9fUPhQ
@book clrs|Chapters 6 and 12
## Words
Root (top), leaf (no children), depth (edges from the root), height (longest path down, in edges).

{{fig:bst}}

## Traversals
| Name | Order | For the tree above |
|---|---|---|
| Preorder | **Root**, left, right | 8 3 1 6 10 14 |
| Inorder | Left, **root**, right | 1 3 6 8 10 14 |
| Postorder | Left, right, **root** | 1 6 3 14 10 8 |
| Level order | Level by level (uses a queue) | 8 3 10 1 6 14 |

## Numbers to remember (height $h$ in edges)
- Most nodes: $2^{h+1}-1$. Fewest nodes: $h+1$.
- Nodes at level $i$: at most $2^i$.
- Leaves = (nodes with two children) + 1.
- Full binary tree (every node has 0 or 2 children) with $L$ leaves has $2L-1$ nodes.
- Number of BST shapes with $n$ keys: $\frac1{n+1}\binom{2n}n$ → 1, 2, 5, 14, 42.

## Binary search tree
Left subtree smaller, right subtree larger. **Inorder gives sorted order.** Search, insert and delete take $O(h)$: $O(\log n)$ if balanced, $O(n)$ if it is a chain.

Deleting a node with two children: replace it with the next larger key (inorder successor).

**Heap:** a complete binary tree where the parent is ≥ its children (max-heap). Insert and remove-max $O(\log n)$; build $O(n)$. In an array with index from 0, the children of $i$ are $2i+1$ and $2i+2$.

:::example Rebuild from traversals
Preorder `A B D E C`, Inorder `D B E A C`.

1. First of preorder = root = **A**.
2. In inorder, left of A is `D B E`, right is `C`.
3. Left part has preorder `B D E`, so its root is B with children D and E.
4. Postorder: `D E B C A`.
:::

:::mistake
Preorder + postorder alone do **not** always give a unique tree. You need inorder. (For a full binary tree, pre + post is enough.)
:::
???
Q nat 1 = 5
How many different binary search trees can be made with the keys 1, 2, 3?
> $\frac14\binom63=5$.
%% comb(6,3)//4
Q mcq 2
Preorder: `P Q S R T`. Inorder: `S Q P T R`. The postorder is
- `S Q R T P`
* `S Q T R P`
- `Q S T R P`
- `S T Q R P`
> Root P. Left: Q with left child S. Right: R with left child T.
Q nat 2 = 3
Insert 50, 30, 70, 20, 40, 35 into an empty BST in this order. What is the height in edges?
> Path 50 → 30 → 40 → 35 has 3 edges.
%% 3
Q nat 1 = 19
A full binary tree (each node has 0 or 2 children) has 10 leaves. How many nodes are there?
> $2\times10-1=19$.
%% 19

@@ pd-hash | PD | Hash tables | 60
@why Linear probing questions are simple, but only if you go slowly.
@videos W5q0xgxmRd8,hmMYPZ5wLX0,ZEyPqqRTO00,54iv1si4YCM
@book clrs|Chapter 11
## The idea
A hash function turns a key into an index, like $h(k)=k\bmod10$. So you can find a key in $O(1)$ time on average. Python `dict` and `set` work this way.

Two keys can get the same index. That is a **collision**.

{{fig:hash}}

## Two ways to handle collisions
**1. Chaining.** Each slot keeps a linked list. Average search $O(1+\alpha)$ where the load factor $\alpha=\dfrac{n}{m}$ = keys ÷ slots.

**2. Open addressing.** Find another free slot inside the table:

| Method | $i$-th try | Problem |
|---|---|---|
| Linear probing | $(h(k)+i)\bmod m$ | Primary clustering: long runs |
| Quadratic probing | $(h(k)+i^2)\bmod m$ | Secondary clustering |
| Double hashing | $(h_1(k)+i\,h_2(k))\bmod m$ | Best spread |

With uniform hashing, the expected number of probes in an unsuccessful search is at most $\dfrac1{1-\alpha}$. In open addressing $\alpha\le1$. In chaining it can be more than 1.

Worst case search is $O(n)$ in both.

:::example Linear probing
$m=10$, $h(k)=k\bmod10$. Insert 12, 22, 13, 32.

- 12 → slot 2
- 22 → 2 is full → slot 3
- 13 → 3 is full → slot 4
- 32 → 2, 3, 4 are full → slot 5
:::

:::mistake
When you delete in open addressing, do not leave the slot empty. Put a "deleted" mark. Otherwise a later search stops too early.
:::
???
Q nat 2 = 5
$m=7$, $h(k)=k\bmod7$, linear probing. Insert 10, 17, 24. At which index is 24 stored?
> All hash to 3. 10→3, 17→4, 24→5.
%% 5
Q nat 1 = 0.75
A hash table with 40 slots holds 30 keys. What is the load factor? (two decimals)
> $30/40$.
%% .75
Q mcq 1
With uniform hashing, open addressing and $\alpha=0.8$, the expected number of probes in an unsuccessful search is at most
- 1.25
- 2
* 5
- 8
> $\frac1{1-0.8}=5$.
Q nat 2 = 0.72 ~0.001
Three keys are hashed uniformly into 10 slots. Find the probability that there is no collision. (two decimals)
> $1\times0.9\times0.8=0.72$.
%% .72

@@ pd-sort1 | PD | Selection, bubble and insertion sort | 70
@why GATE asks you to count comparisons and swaps. Know exactly what each one does.
@videos Lrd1QaKyok4,re9ytVtt5zg,s9fmGjFY1v0
@ncert lecs105|Class 12 CS, Ch 5: Sorting
@book clrs|Chapter 2
## Three simple ideas
- **Selection sort:** find the smallest, put it first. Repeat for the rest.
- **Bubble sort:** compare neighbours and swap if wrong. The biggest "bubbles" to the end.
- **Insertion sort:** like sorting cards in your hand. Take the next card and slide it left to its place.

{{fig:sorts}}

| | Best | Worst | Swaps (worst) | Stable? |
|---|---|---|---|---|
| Selection | $O(n^2)$ | $O(n^2)$ | $n-1$ | No |
| Bubble (with early stop) | $O(n)$ | $O(n^2)$ | $\frac{n(n-1)}2$ | Yes |
| Insertion | $O(n)$ | $O(n^2)$ | $\frac{n(n-1)}2$ | Yes |

All three use $O(1)$ extra space. **Stable** means equal items keep their original order.

- Bubble without early stop and selection always make $\frac{n(n-1)}2$ comparisons.
- **Swaps in bubble sort = shifts in insertion sort = number of inversions.** An inversion is a pair in the wrong order.
- Insertion sort is best for data that is **almost sorted**.

:::example Insertion sort on 5, 2, 4, 1
- Take 2: **2 5** 4 1
- Take 4: **2 4 5** 1
- Take 1: **1 2 4 5**

Inversions: (5,2), (5,4), (5,1), (2,1), (4,1) = 5 shifts.
:::

:::example Bubble sort, first pass on 5, 3, 4, 1
5↔3 → 3 5 4 1. 5↔4 → 3 4 5 1. 5↔1 → 3 4 1 5. Now 5 is in its final place.
:::
???
Q nat 2 = 8
How many swaps does bubble sort make on `[5, 3, 4, 1, 2]`?
> Inversions: 5 is before 3, 4, 1, 2 (4). 3 before 1, 2 (2). 4 before 1, 2 (2). Total 8.
%% inv([5,3,4,1,2])
Q nat 1 = 45
How many comparisons does selection sort make on 10 items?
> $\frac{10\times9}2=45$.
%% 45
Q mcq 1
Which algorithm is fastest on an array that is already sorted?
- Selection sort
* Insertion sort
- Merge sort
- Quicksort with the first element as pivot
> Insertion sort only makes $n-1$ comparisons.
Q msq 2
Which are true?
* Selection sort makes at most $n-1$ swaps
- Selection sort (with swaps) is stable
* Insertion sort is in-place
* After $k$ passes of bubble sort, the $k$ largest items are in their final places
> Selection sort's long-distance swap can jump an item over an equal one.

@@ pd-sort2 | PD | Merge sort and quicksort | 80
@why Divide and conquer: recurrences, worst cases and pivot tricks.
@videos tn9hxD8gx2M,tWCaFVJMUi8,eN4RBi4pMvI
@book clrs|Chapters 2 and 7
## Merge sort: split, sort, merge
{{fig:merge}}

Cut into halves until single items are left. Then merge sorted halves by comparing the fronts.

- $T(n)=2T(n/2)+O(n)=O(n\log n)$ in **every** case.
- Needs $O(n)$ extra space. Stable.
- Merging two sorted lists of size $m$ and $n$ takes between $\min(m,n)$ and $m+n-1$ comparisons.

## Quicksort: pick a pivot, partition
Put smaller items to the left and larger items to the right of the pivot. The pivot is now in its **final place**. Then sort both sides.

| Case | When | Time |
|---|---|---|
| Best | Pivot always in the middle | $O(n\log n)$ |
| Average | Random order | $O(n\log n)$ |
| Worst | Pivot always the smallest or largest | $O(n^2)$ |

With the first or last element as pivot, the worst case is **already sorted** data. A random pivot makes it unlikely. Quicksort is in-place but not stable.

Average recurrence: $T(n)=\frac1n\sum_{k=0}^{n-1}[T(k)+T(n-k-1)]+O(n)$.

:::example Which was the pivot?
After one partition the array is `3 1 2 5 9 7 8`. A pivot must have everything smaller on its left and larger on its right. Only 5 works here.
:::

## Which sort should I pick?
- Guaranteed $O(n\log n)$ and stable → merge sort
- Little memory and fast in practice → quicksort
- Small or nearly sorted → insertion sort
- Any **comparison** sort needs at least $\Omega(n\log n)$ comparisons in the worst case
???
Q mcq 1
Quicksort always picks the last element as pivot. On which input is it slowest?
- Random order
* Sorted in increasing order
- Median always chosen
- An array where the pivot always splits in half
> The pivot is always the largest, so one side has $n-1$ items.
Q nat 2 = 11
What is the maximum number of comparisons to merge two sorted lists of sizes 5 and 7?
> $5+7-1=11$.
%% 11
Q nat 2 = 10
$T(n)=T(n-1)+n$ with $T(0)=0$. Find $T(4)$.
> $1+2+3+4=10$.
%% 10
Q msq 2
Which are true?
* Merge sort is stable
* Merge sort takes $O(n\log n)$ in the worst case
- Quicksort needs $O(n)$ extra array space
* If the pivot always splits 1:3, quicksort is still $O(n\log n)$
> Any fixed ratio split gives a depth of $O(\log n)$.

@@ pd-graph | PD | Graphs, BFS and DFS | 90
@why Graph questions connect to AI search too, so this lesson pays twice.
@videos N2P7w22tN9c,j0IYCyBdzfA,3tkcfvCNtM8,s5xFTBnat3M
@book clrs|Chapter 20
## Words
Vertices (points) and edges (lines). Directed edges have arrows. Weighted edges have a cost.

- Sum of degrees $=2E$. So the number of odd-degree vertices is even.
- Simple undirected graph: at most $\frac{n(n-1)}2$ edges.
- **Tree:** connected with no cycle. It has $n-1$ edges.
- Graph with $n$ vertices and $c$ components: at least $n-c$ edges.
- **Bipartite:** you can use 2 colours. True exactly when there is no odd cycle.

| Storage | Space | Check edge (u,v) | List the neighbours |
|---|---|---|---|
| Adjacency matrix | $O(V^2)$ | $O(1)$ | $O(V)$ |
| Adjacency list | $O(V+E)$ | $O(\deg)$ | $O(\deg)$ |

## Two ways to walk
{{fig:bfsdfs}}

| | BFS | DFS |
|---|---|---|
| Uses | Queue | Stack or recursion |
| Goes | Level by level | As deep as possible, then back |
| Good for | **Shortest path when all edges cost the same** | Cycles, topological sort, components |
| Time (adjacency list) | $O(V+E)$ | $O(V+E)$ |

- In an undirected graph, DFS has only **tree** and **back** edges. No cross edges.
- A directed graph has a cycle exactly when DFS finds a back edge.

## Topological sort
An order of a **directed acyclic graph** where every arrow goes forward. Repeat: take a vertex with no incoming edges, write it, remove it. There can be many correct orders.

:::example Count topological orders
Edges A→C, B→C, C→D. A and B can come in any order, then C, D. So 2 orders.
:::
???
Q nat 1 = 14
A tree has 15 vertices. How many edges does it have?
> $n-1=14$.
%% 14
Q mcq 2
BFS starts at A in the undirected graph with edges A–B, A–C, B–D, C–D, D–E. Neighbours are taken in alphabetical order. The visit order is
* A B C D E
- A B D C E
- A B D E C
- A C B D E
> Level 1: B, C. Level 2: D. Level 3: E. (A B D C E is the DFS order.)
Q nat 2 = 6
How many topological orders exist for the graph with vertices A, B, C, D and edges A→B, A→C, A→D only?
> A first, then any order of 3: $3!=6$.
%% 6
Q msq 2
$G$ is a simple connected undirected graph. Which are true?
* BFS gives shortest paths when every edge has weight 1
* The number of vertices of odd degree is even
- DFS on $G$ can have cross edges
* If $G$ has $n$ vertices and $n$ edges, it has exactly one cycle
> Undirected DFS has no cross edges.

@@ pd-path | PD | Shortest paths: Dijkstra and Bellman–Ford | 70
@why "Shortest path" is in the syllabus by name. Tracing Dijkstra is a standard question.
@videos Gd92jSu_cZk,R3g2SSlyY_0,SiI03wnREt4
@book clrs|Chapter 22
## Which algorithm?
| Graph | Use | Time |
|---|---|---|
| All edges equal | BFS | $O(V+E)$ |
| Weights $\ge0$ | Dijkstra | $O((V+E)\log V)$ with a heap |
| Some negative weights | Bellman–Ford | $O(VE)$ |
| All pairs | Floyd–Warshall | $O(V^3)$ |

## Dijkstra in simple words
1. Distance to start = 0, to all others = ∞.
2. Pick the **unvisited vertex with the smallest distance**. It is now final.
3. For each neighbour, see if going through this vertex is shorter. If yes, update. This is called **relaxing**.
4. Repeat.

{{fig:dijkstra}}

:::example Trace for the graph above, start S
| Picked | A | B | C | T |
|---|---|---|---|---|
| S (0) | 4 | 1 | ∞ | ∞ |
| B (1) | **3** | – | 6 | ∞ |
| A (3) | – | – | **4** | ∞ |
| C (4) | – | – | – | **7** |
| T (7) | done | | | |

Shortest path to T: S → B → A → C → T with cost 7.
:::

## Why Dijkstra fails with negative edges
It says "final" too early. A negative edge found later could make that distance smaller.

**Bellman–Ford** relaxes every edge $V-1$ times. If an edge can still be relaxed after that, there is a **negative cycle** and no shortest path exists.

:::mistake
Adding the same number to every edge to remove negatives **changes** the answer. A path with more edges gets a bigger addition.
:::
???
Q nat 2 = 5
Directed edges: S→A (2), S→B (6), A→B (3), B→T (1), A→T (7). What is the shortest distance from S to B?
> S→A→B $=5$, which is less than 6.
%% 5
Q nat 2 = 6
In the same graph (S→A 2, S→B 6, A→B 3, B→T 1, A→T 7), what is the shortest distance from S to T?
> S→A→B→T $=2+3+1=6$.
%% 6
Q mcq 1
All edge weights are doubled. The shortest path between two vertices
* stays the same path, with doubled length
- can become a different path
- does not exist
- has the same length
> Every path's cost doubles, so the order of paths does not change.
Q msq 2
Which are true?
* Dijkstra can give wrong results with negative edges
* Bellman–Ford can detect a negative cycle reachable from the source
- Adding 5 to every edge never changes the shortest path
* BFS solves shortest paths when all weights are equal and positive
> Adding a constant hurts paths with more edges.
