@@ ai-uninf | AI | Uninformed search | 80
@why Order of expansion and time/space comparison are standard questions.
@videos PyBJ5XBfsS4,h9-XnCveZoE,jrbSdAiGiVg,jmyUhft7lK4
@book aima|Chapter 3
## The idea
A search problem has a **start state**, **actions**, a **goal test** and **path costs**. The computer explores states until it finds the goal.

**Uninformed** (blind) search knows nothing about how far the goal is.

{{fig:searchtree}}

| Method | Picks next | Complete? | Optimal? | Time | Space |
|---|---|---|---|---|---|
| BFS | Shallowest (queue) | Yes | Yes, if all steps cost the same | $O(b^d)$ | $O(b^d)$ |
| DFS | Deepest (stack) | No (infinite paths) | No | $O(b^m)$ | $O(bm)$ |
| Depth-limited | DFS with limit $l$ | Only if $l\ge d$ | No | $O(b^l)$ | $O(bl)$ |
| Iterative deepening | DFS with limit 0, 1, 2, … | Yes | Yes, if all steps cost the same | $O(b^d)$ | $O(bd)$ |
| Uniform cost (UCS) | Lowest path cost $g(n)$ | Yes, if costs $\ge\epsilon>0$ | **Yes** | $O(b^{1+\lfloor C^*/\epsilon\rfloor})$ | same |
| Bidirectional | From both ends | Yes, with BFS | Yes, with BFS and equal costs | $O(b^{d/2})$ | $O(b^{d/2})$ |

$b$ = branching factor, $d$ = depth of the best goal, $m$ = maximum depth.

**Iterative deepening** has the small memory of DFS and the completeness of BFS. The repeated work is small because most nodes are in the last level.

- Nodes in a full tree up to depth $d$: $1+b+b^2+\dots+b^d=\dfrac{b^{d+1}-1}{b-1}$
- UCS tests for the goal when a node is **taken out** of the queue, not when it is added.
- UCS is Dijkstra that stops at the goal.

:::example UCS
S→A (1), S→G (10), A→G (5). UCS takes S, then A (1), then G with cost 6. It does not stop at the first G it sees (cost 10).
:::
???
Q nat 2 = 40
A complete search tree has branching factor 3. How many nodes are there from depth 0 to depth 3?
> $1+3+9+27=40$.
%% 40
Q mcq 1
Which search uses the least memory but still finds the shallowest goal?
- BFS
- DFS
* Iterative deepening
- Uniform cost search
> Space $O(bd)$ and complete.
Q msq 2
Which are true?
* BFS is optimal when all step costs are equal
- DFS is optimal
* UCS is the same as BFS in order of depth when all step costs are equal
* A* search is not an uninformed search
> A* uses a heuristic.

@@ ai-inf | AI | Informed search: greedy and A* | 90
@why A* tracing and admissible heuristics come again and again.
@videos J2Uqi_VoU_E,ugHzGN5VFf4,tvAh0JZF2YE,yTtkjjk50w4
@book aima|Chapter 3
## The idea
A **heuristic** $h(n)$ is a guess of the remaining cost to the goal. Example: the straight-line distance on a map.

| Search | Picks the lowest | Optimal? |
|---|---|---|
| Uniform cost | $g(n)$ = cost so far | Yes |
| Greedy best-first | $h(n)$ = guess to go | No |
| **A\*** | $f(n)=g(n)+h(n)$ | Yes, with a good $h$ |

{{fig:astar}}

:::example Trace A* on the graph above
| Step | Take out | Queue after ($f=g+h$) |
|---|---|---|
| 1 | S ($0+5=5$) | A: $1+4=5$, B: $4+2=6$ |
| 2 | A (5) | B: cheaper via A, $g=1+2=3$, $f=3+2=5$; G: $1+7=8$ |
| 3 | B (5) | G: $3+2=5$ |
| 4 | G (5) | done: S→A→B→G, cost 5 |
:::

## When is A* optimal?
- **Admissible:** never guesses too high. $0\le h(n)\le h^*(n)$. Needed for **tree search**.
- **Consistent:** $h(n)\le c(n,n')+h(n')$ for each edge. Needed for **graph search** (when you never reopen a node).
- Consistent ⟹ admissible (when $h(goal)=0$). The reverse is not always true.

## Working with heuristics
- If $h_1,h_2$ are admissible, then $\max(h_1,h_2)$, $\min(h_1,h_2)$ and the average are admissible. **The sum may not be.**
- $\max(h_1,h_2)$ is the best of these because it is the closest to the truth.
- If $h_2\ge h_1$ everywhere (both admissible), $h_2$ **dominates** and expands fewer nodes (apart from ties).
- $h=0$: A* becomes uniform cost search.
- For the 8-puzzle, the sum of Manhattan distances dominates the number of misplaced tiles.

**Hill climbing** always moves to the best neighbour. It uses little memory but can get stuck on a local maximum or a flat area.
???
Q mcq 1
$h_1$ and $h_2$ are admissible. Which one is **not** surely admissible?
- $\max(h_1,h_2)$
- $\min(h_1,h_2)$
- $0.5h_1+0.5h_2$
* $h_1+h_2$
> The sum can be larger than the true cost.
Q nat 2 = 9
S→A costs 3 and S→B costs 2. $h(A)=6$, $h(B)=9$. What is the $f$ value of the first node that A* expands after S?
> $f(A)=9$, $f(B)=11$. A is taken.
%% 9
Q mcq 2
The true costs to the goal from P and Q are 5 and 3. The edge P→Q costs 2. $h(P)=5$, $h(Q)=1$. The heuristic is
- consistent and admissible
* admissible but not consistent
- consistent but not admissible
- neither
> $5\le5$ and $1\le3$: admissible. But $h(P)=5>2+1=3$: not consistent.
Q msq 1
Which are true?
* A* with $h=0$ behaves like uniform cost search
- Greedy best-first search is optimal
* Every consistent heuristic with $h(goal)=0$ is admissible
- An admissible heuristic may overestimate the cost
> Admissible means it never overestimates.

@@ ai-adv | AI | Adversarial search: minimax and alpha–beta | 70
@why A game tree question appears almost every year.
@videos P0-FAgMXSb4,VOveuWL5tW0,US5vvRFTRGk,dEs_kbvu_0s
@book aima|Chapter 5
## Minimax
Two players: **MAX** wants a high score, **MIN** wants a low score. Both play perfectly. Start at the leaves and go up. MAX nodes take the largest child, MIN nodes the smallest.

{{fig:minimax}}

Time $O(b^m)$, space $O(bm)$.

## Alpha–beta pruning
Skip branches that cannot change the answer.

- $\alpha$ = the best (highest) value MAX can already get
- $\beta$ = the best (lowest) value MIN can already get
- **Prune when $\alpha\ge\beta$.**

:::example The tree above
1. Left MIN node: $\min(3,12,8)=3$. Now the root has $\alpha=3$.
2. Middle MIN node: first leaf is 2. So this node is at most 2. MAX already has 3. **Skip the other two leaves.**
3. Right MIN node: 14, then 5, then 2 → 2. Nothing could be skipped.
4. The root value is 3.
:::

- Pruning **never changes the root value**. It only saves time.
- Best move order: $O(b^{m/2})$, so you can look twice as deep. Worst order: no saving.

**With chance (dice):** expectiminimax takes the average at chance nodes. Example: 0.5 × 4 + 0.5 × 8 = 6.
???
Q nat 2 = 4
The root is MAX with three MIN children. Their leaves are (4, 7), (2, 9), (3, 5). Find the minimax value.
> MIN values are 4, 2, 3. MAX takes 4.
%% max(4,2,3)
Q nat 2 = 2
For the same tree (leaves (4, 7), (2, 9), (3, 5), left to right), how many leaves does alpha–beta skip?
> After the first child $\alpha=4$. Leaf 2 ≤ 4: skip 9. Leaf 3 ≤ 4: skip 5.
%% 2
Q msq 1
Which are true about alpha–beta pruning?
* It gives the same root value as minimax
* The order of the children affects how much is pruned
- It works only for trees of depth 2
- It always prunes something
> With a bad order, nothing is pruned.

@@ ai-prop | AI | Propositional logic | 70
@why Tautology and equivalence questions can be solved in a minute with a truth table.
@videos PZ3uSn4BDzc,519FvcUQqYU,EQidqv5vLA8
@ncert kemh101|Class 11 Maths, Ch 1: Sets (same rules as logic)
@book aima|Chapter 7
## Connectives
| $p$ | $q$ | $\neg p$ | $p\wedge q$ | $p\vee q$ | $p\Rightarrow q$ | $p\Leftrightarrow q$ |
|---|---|---|---|---|---|---|
| T | T | F | T | T | T | T |
| T | F | F | F | T | **F** | F |
| F | T | T | F | T | T | F |
| F | F | T | F | F | T | T |

$p\Rightarrow q$ is false **only** when $p$ is true and $q$ is false. A false start makes it true.

## Equivalences to remember
- $p\Rightarrow q\equiv\neg p\vee q$
- $p\Rightarrow q\equiv\neg q\Rightarrow\neg p$ (contrapositive)
- De Morgan: $\neg(p\wedge q)\equiv\neg p\vee\neg q$ and $\neg(p\vee q)\equiv\neg p\wedge\neg q$
- $\neg(p\Rightarrow q)\equiv p\wedge\neg q$
- $p\Rightarrow q$ is **not** the same as $q\Rightarrow p$ (converse)

## Words to logic
| English | Logic |
|---|---|
| p only if q | $p\Rightarrow q$ |
| p if q | $q\Rightarrow p$ |
| p unless q | $\neg q\Rightarrow p$ |
| p is sufficient for q | $p\Rightarrow q$ |
| p is necessary for q | $q\Rightarrow p$ |

## Kinds of sentences
- **Tautology (valid):** always true
- **Contradiction (unsatisfiable):** always false
- **Satisfiable:** true in at least one row
- $X$ **entails** $Y$ ($X\models Y$): in each row where $X$ is true, $Y$ is true. This holds exactly when $X\Rightarrow Y$ is a tautology, and when $X\wedge\neg Y$ is unsatisfiable.

## Inference rules
- **Modus ponens:** $p$, $p\Rightarrow q$ ⟹ $q$
- **Modus tollens:** $\neg q$, $p\Rightarrow q$ ⟹ $\neg p$
- **Resolution:** $(a\vee b)$, $(\neg b\vee c)$ ⟹ $(a\vee c)$. Works on CNF (AND of ORs). To prove $Y$: add $\neg Y$ and find an empty clause.

:::example Fast tautology test
Is $(p\wedge\neg q)\Rightarrow(\neg p\Rightarrow q)$ a tautology? Try to make it false: we need the left true ($p=T,q=F$) and the right false ($\neg p=T,q=F$). This needs $p=T$ and $p=F$. Impossible, so it is a tautology.
:::
???
Q mcq 1
$\neg(p\Rightarrow q)$ is equivalent to
- $\neg p\Rightarrow\neg q$
* $p\wedge\neg q$
- $\neg p\vee q$
- $q\Rightarrow p$
> It is false only when p is T and q is F.
%% all((not((not p) or q))==(p and not q) for p in (0,1) for q in (0,1))
Q nat 2 = 3
In how many of the 4 truth-table rows is $\big((p\vee q)\Rightarrow(p\wedge q)\big)\vee p$ true?
> For $(F,T)$: $T\Rightarrow F$ is F and $p$ is F, so false. The other three are true.
%% sum(1 for p in (0,1) for q in (0,1) if ((not(p or q)) or (p and q)) or p)
Q msq 2
Which are tautologies?
* $p\vee\neg p$
* $(p\wedge(p\Rightarrow q))\Rightarrow q$
- $(p\Rightarrow q)\Rightarrow(q\Rightarrow p)$
* $p\Rightarrow(p\vee q)$
> The third fails for $p=F,q=T$.
Q mcq 1
"You pass only if you study" is
* pass ⇒ study
- study ⇒ pass
- ¬pass ⇒ ¬study
- pass ⇔ study
> "p only if q" means $p\Rightarrow q$.

@@ ai-pred | AI | Predicate (first-order) logic | 60
@why Translating English into logic has one big trap. Learn it and you win the mark.
@videos V-ShWx0UqkY,Aw3EOSr64j0,XYfTz5gziBk
@book aima|Chapters 8 and 9
## The idea
Propositional logic cannot talk about "all" or "some". Predicate logic can.

- **Predicate:** a property or relation. $King(x)$, $Likes(x,y)$
- $\forall x$: for all $x$
- $\exists x$: there is at least one $x$

## The big trap
| English | Correct | Wrong |
|---|---|---|
| All kings are persons | $\forall x\,(King(x)\Rightarrow Person(x))$ | $\forall x\,(King(x)\wedge Person(x))$ |
| Some king is rich | $\exists x\,(King(x)\wedge Rich(x))$ | $\exists x\,(King(x)\Rightarrow Rich(x))$ |

**$\forall$ goes with $\Rightarrow$. $\exists$ goes with $\wedge$.** The first wrong version says everything in the world is a king.

## Negation
$$\neg\forall x\,P(x)\equiv\exists x\,\neg P(x)\qquad\neg\exists x\,P(x)\equiv\forall x\,\neg P(x)$$

"Not everybody likes tea" = "somebody does not like tea".

## Order matters
- $\forall x\exists y\,Loves(x,y)$: everyone loves someone (maybe different people).
- $\exists y\forall x\,Loves(x,y)$: there is one person whom everyone loves.
- The second implies the first, not the reverse.

## Valid or not?
- $\forall x P(x)\Rightarrow\exists xP(x)$ ✓ (the world is not empty)
- $\exists xP(x)\Rightarrow\forall xP(x)$ ✗
- $\forall x(P\wedge Q)\equiv\forall xP\wedge\forall xQ$ ✓
- $\exists x(P\vee Q)\equiv\exists xP\vee\exists xQ$ ✓
- $\exists x(P\wedge Q)\Rightarrow\exists xP\wedge\exists xQ$ ✓, but the reverse ✗

**Unification** makes two sentences the same: $Knows(Ram,x)$ and $Knows(y,Sita)$ unify with $\{y/Ram,\ x/Sita\}$.

:::example Translate
"Every student who studies passes some exam": $\forall x\,[(Student(x)\wedge Studies(x))\Rightarrow\exists y\,(Exam(y)\wedge Passes(x,y))]$
:::
???
Q mcq 1
"No bird is a fish" is
* $\forall x(Bird(x)\Rightarrow\neg Fish(x))$
- $\forall x(Bird(x)\wedge\neg Fish(x))$
- $\exists x(Bird(x)\wedge\neg Fish(x))$
- $\neg\forall x(Bird(x)\Rightarrow Fish(x))$
> For all x: if it is a bird, it is not a fish.
Q mcq 1
The negation of $\forall x\,(P(x)\Rightarrow Q(x))$ is
- $\forall x\,(P(x)\wedge\neg Q(x))$
* $\exists x\,(P(x)\wedge\neg Q(x))$
- $\exists x\,(\neg P(x)\vee Q(x))$
- $\forall x\,(\neg P(x)\Rightarrow Q(x))$
> Change $\forall$ to $\exists$ and negate the implication.
Q msq 2
Which are valid (true in every non-empty world)?
* $\forall xP(x)\Rightarrow\exists xP(x)$
* $\exists y\forall xR(x,y)\Rightarrow\forall x\exists yR(x,y)$
- $\forall x\exists yR(x,y)\Rightarrow\exists y\forall xR(x,y)$
- $\exists xP(x)\wedge\exists xQ(x)\Rightarrow\exists x(P(x)\wedge Q(x))$
> Everyone may love a different person, so the third fails.

@@ ai-bn | AI | Bayesian networks and conditional independence | 100
@why This is the "conditional independence representation" part of the syllabus.
@videos DVnubVOjZtg,yDs_q6jKHb0,xDyMuT9BliI,bMTWaUK0PUU
@book aima|Chapter 13
## The idea
A Bayesian network is a picture of what causes what. Arrows go from cause to effect, with no cycles. Each node has a table: its probability **given its parents**.

{{fig:bayesnet}}

$$P(x_1,\dots,x_n)=\prod_iP(x_i\mid parents(x_i))$$

:::example Joint probability from the picture
$P(R,\ \neg S,\ W)=P(R)\cdot P(\neg S\mid R)\cdot P(W\mid R,\neg S)=0.2\times0.99\times0.8=0.158$
:::

## Count the numbers you need
A binary node with $k$ binary parents needs $2^k$ numbers. Add over all nodes. The full joint table of $n$ binary variables needs $2^n-1$.

Rain (1) + Sprinkler with 1 parent (2) + Wet with 2 parents (4) = 7.

## Three patterns (d-separation)
{{fig:dsep}}

| Pattern | Middle not known | Middle known |
|---|---|---|
| Chain $A\to B\to C$ | Dependent | **Independent** |
| Fork $A\leftarrow B\to C$ | Dependent | **Independent** |
| Collider $A\to B\leftarrow C$ | **Independent** | Dependent |

The collider works the other way round. This is called **explaining away**. The alarm rings. If you learn there was an earthquake, a burglar becomes less likely. Knowing a **descendant** of the collider also opens the path.

A path is **blocked** if at least one step on it is blocked. Two variables are independent (d-separated) if **every** path is blocked.

- A node is independent of its non-descendants given its parents.
- A node is independent of everything else given its **Markov blanket**: parents, children, and the children's other parents.
???
Q nat 2 = 10
Binary variables: A and B have no parents, C has parents A and B, D has parent C, E has parent C. How many independent parameters are needed?
> $1+1+4+2+2=10$.
%% 10
Q nat 2 = 0.24 ~0.001
Chain A→B→C. $P(A)=0.5$, $P(B\mid A)=0.8$, $P(C\mid B)=0.6$. Find $P(A,B,C)$ all true. (two decimals)
> $0.5\times0.8\times0.6=0.24$.
%% .24
Q msq 2
The network is $A\to C\leftarrow B$, $C\to D$. Which are guaranteed by the graph?
* $A$ and $B$ are independent
- $A$ and $B$ are independent given $C$
- $A$ and $B$ are independent given $D$
* $A$ and $D$ are independent given $C$
> C is a collider. Knowing C or its child D connects A and B.
Q mcq 1
In a fork $X\leftarrow Z\to Y$, $X$ and $Y$ are
- always independent
* independent given $Z$
- dependent given $Z$
- the same variable
> The common cause Z explains the link.

@@ ai-ve | AI | Exact inference: variable elimination | 80
@why Named in the syllabus. The numerical is just careful adding.
@videos FDNB0A61PGE,dkeUDOzoC30
@book aima|Chapter 13
## The idea
**Inference** = answer a question like $P(\text{Rain}\mid\text{Wet grass})$ from the network.

- **Query:** what you want
- **Evidence:** what you know
- **Hidden:** everything else. Add over all its values ("sum out").

$$P(Q\mid e)=\alpha\sum_{hidden}\prod_iP(x_i\mid parents)$$

$\alpha$ makes the answers add up to 1.

## Inference by enumeration vs variable elimination
Enumeration writes the full sum and repeats work. **Variable elimination** pushes each sum inside as far as possible and saves the results in small tables called **factors**.

{{fig:ve}}

1. Write one factor for each node. Put in the evidence.
2. For each hidden variable: **multiply** the factors that contain it, then **sum it out**.
3. Multiply what is left and normalise.

:::example Chain A → B → C, find P(C = 1)
$P(A{=}1)=0.6$. $P(B{=}1\mid A{=}1)=0.7$, $P(B{=}1\mid A{=}0)=0.2$. $P(C{=}1\mid B{=}1)=0.9$, $P(C{=}1\mid B{=}0)=0.3$.

- Sum out A: $P(B{=}1)=0.6(0.7)+0.4(0.2)=0.5$
- Sum out B: $P(C{=}1)=0.5(0.9)+0.5(0.3)=0.6$
:::

## Facts
- It is **exact**. The answer does not depend on the elimination order.
- But the **cost** depends on the order: the largest factor created decides it. Finding the best order is NP-hard.
- For a tree-shaped network (polytree) the time is linear in the size of the network. In general, exact inference is NP-hard.
- You can delete any variable that is not an ancestor of the query or the evidence.

A factor over $k$ binary variables has $2^k$ entries.
???
Q nat 2 = 0.42 ~0.001
For the chain A → B with $P(A{=}1)=0.6$ and $P(B{=}1\mid A{=}1)=0.7$, find $P(A{=}1,B{=}1)$. (two decimals)
> $0.6\times0.7=0.42$.
%% .42
Q nat 2 = 0.84 ~0.005
With $P(A{=}1)=0.6$, $P(B{=}1\mid A{=}1)=0.7$, $P(B{=}1\mid A{=}0)=0.2$, find $P(A{=}1\mid B{=}1)$. (two decimals)
> $0.42/0.5=0.84$.
%% .42/(.42+.08)
Q msq 2
Which are true about variable elimination?
* It is an exact method
* The order changes the amount of work
- The order changes the final probability
* It uses factors that are multiplied and summed
> The result is exact for every order.
Q nat 1 = 16
How many entries does a factor over 4 binary variables have?
> $2^4=16$.
%% 16

@@ ai-samp | AI | Approximate inference by sampling | 70
@why The last line of the syllabus. Know the four methods and one small calculation each.
@videos kGlR6gBIjTk,ilmJD8tRg-Q,D4x0NB5cKGE,UsbzzUbhvfQ
@book aima|Chapter 13
## The idea
Exact calculation can be too slow. So **simulate** the network many times and count.

| Method | How | Weakness |
|---|---|---|
| **Prior (direct) sampling** | Sample every node from top to bottom | No evidence |
| **Rejection sampling** | Do the same, and throw away samples that do not match the evidence | Wastes most samples if the evidence is rare |
| **Likelihood weighting** | **Fix** the evidence and sample the rest. Weight each sample | Bad when the evidence is at the bottom of the network |
| **Gibbs sampling (MCMC)** | Start anywhere. Change one non-evidence variable at a time using its Markov blanket | Needs time to settle (burn-in) |

{{fig:sampling}}

All of them get closer to the true answer with more samples.

## Rejection sampling
$$P(Q\mid e)\approx\frac{\text{samples with }Q\text{ and }e}{\text{samples with }e}$$

## Likelihood weighting
$$w=\prod_{\text{evidence }E_i}P(e_i\mid parents(E_i))\qquad P(Q\mid e)\approx\frac{\sum w\text{ where }Q\text{ is true}}{\sum w}$$

:::example Rejection
1000 samples. Wet grass is true in 200 of them. In 150 of those, Rain is true. $P(Rain\mid Wet)\approx150/200=0.75$. We threw away 800 samples.
:::

:::example Likelihood weight
Evidence: Wet = true. A sample has Rain = true, Sprinkler = false, and $P(Wet\mid R,\neg S)=0.8$. Then $w=0.8$. If the evidence also includes Sprinkler = false with $P(\neg S\mid R)=0.99$, then $w=0.99\times0.8=0.792$.
:::
???
Q nat 2 = 0.6 ~0.001
Rejection sampling: 500 samples, 100 agree with the evidence, and 60 of those have Q true. Estimate $P(Q\mid e)$. (one decimal)
> $60/100$.
%% .6
Q nat 2 = 0.75 ~0.001
Likelihood weighting gives three samples: (Q true, 0.6), (Q false, 0.3), (Q true, 0.3). Estimate $P(Q\mid e)$. (two decimals)
> $0.9/1.2=0.75$.
%% .9/1.2
Q msq 2
Which are approximate inference methods?
* Rejection sampling
* Gibbs sampling
- Variable elimination
* Likelihood weighting
> Variable elimination is exact.
Q mcq 1
Rejection sampling is very slow when
- the network is small
* the evidence is very unlikely
- all variables are binary
- there is no evidence
> Almost all samples are thrown away.
