@@ ml-intro | ML | ML basics: bias, variance, cross-validation, metrics | 100
@why These ideas are used in every other ML lesson and are asked directly.
@videos Gv9_4yMHFhI,EuBBz3bI-aA,fSytzGwwBVw,Kdsp6soqA7o
@book islp|Chapters 2 and 5
## The idea
Machine learning finds a rule from examples instead of a programmer writing it.

- **Supervised:** examples have answers (labels). Numbers → **regression**. Classes → **classification**.
- **Unsupervised:** no answers. Find groups or simpler shapes.

## Bias and variance
{{fig:biasvar}}

- **Bias:** error because the model is too simple (**underfitting**). Bad on training and test data.
- **Variance:** the model changes a lot with the data (**overfitting**). Good on training, bad on test data.

$$\text{Expected test error}=\text{Bias}^2+\text{Variance}+\text{Noise}$$

| Action | Bias | Variance |
|---|---|---|
| More complex model | ↓ | ↑ |
| More regularisation ($\lambda$ up) | ↑ | ↓ |
| More training data | about the same | ↓ |
| Larger $k$ in kNN | ↑ | ↓ |

## Cross-validation
Never judge a model on the data it learned from.

{{fig:kfold}}

- **k-fold:** cut the data into $k$ parts. Train on $k-1$, test on 1. Repeat $k$ times and average. You train $k$ models.
- **Leave-one-out (LOO):** $k=n$. Trains $n$ models. Low bias, but slow.

Keep the final test set **outside** cross-validation.

## Confusion matrix
{{fig:confusion}}

$$\text{Accuracy}=\frac{TP+TN}{\text{all}}\quad \text{Precision}=\frac{TP}{TP+FP}\quad \text{Recall}=\frac{TP}{TP+FN}$$
$$F_1=\frac{2PR}{P+R}\qquad\text{Specificity}=\frac{TN}{TN+FP}$$

- **Precision:** of those I called positive, how many were right?
- **Recall:** of the real positives, how many did I find?

:::mistake
Accuracy can fool you. If 99% of emails are normal, a model that always says "normal" is 99% accurate and useless.
:::
???
Q nat 1 = 0.75
TP = 30, FP = 10, FN = 20, TN = 40. Find the precision. (two decimals)
> $30/40$.
%% .75
Q nat 2 = 0.67 ~0.005
For the same values (TP = 30, FP = 10, FN = 20, TN = 40), find the $F_1$ score. (two decimals)
> $P=0.75,R=0.6$. $F_1=\frac{0.9}{1.35}=0.667$.
%% .9/1.35
Q nat 1 = 900
You have 1000 samples. 100 are kept for the final test. LOO cross-validation is used on the rest. How many models are trained during cross-validation?
> $1000-100=900$.
%% 900
Q msq 2
A model has 99% training accuracy and 65% test accuracy. Which steps may help?
* Get more training data
* Add regularisation
- Make the model more complex
* Use fewer features
> This is overfitting (high variance), so simplify or add data.

@@ ml-linreg | ML | Linear regression: simple and multiple | 100
@why Fitting a line by hand for 3 or 4 points is a common numerical question.
@videos 7ArmBVF2dCs,zITIFTsivN8,4hhsjVgUEHQ,SjXKegwtJL4
@ncert kest106|Class 11 Statistics, Ch 6: Correlation
@book islp|Chapter 3
## The idea
Draw the line that passes closest to the points. "Closest" means the smallest sum of **squared** vertical gaps (residuals).

{{fig:linreg}}

$$\hat y=\beta_0+\beta_1x,\qquad \text{minimise }\sum(y_i-\hat y_i)^2$$

## Formulas
$$\beta_1=\frac{\sum(x_i-\bar x)(y_i-\bar y)}{\sum(x_i-\bar x)^2}=\frac{\operatorname{Cov}(x,y)}{\operatorname{Var}(x)}=r\,\frac{s_y}{s_x},\qquad \beta_0=\bar y-\beta_1\bar x$$

**Without intercept** ($y=wx$): $w=\dfrac{\sum x_iy_i}{\sum x_i^2}$

## Facts
- The line always passes through $(\bar x,\bar y)$.
- With an intercept, the residuals add up to 0.
- $R^2=1-\dfrac{SS_{res}}{SS_{tot}}$ is the share of variance explained. In simple regression $R^2=r^2$.
- Adding more features never lowers the training $R^2$.

## Multiple regression
Many inputs: $\hat y=X\beta$, where each row of $X$ is one example (first column all 1).

$$\beta=(X^TX)^{-1}X^Ty$$

This is the **normal equation**. It needs independent columns in $X$. Geometrically, $\hat y$ is the **projection** of $y$ onto the column space of $X$.

If two features are nearly the same (**multicollinearity**), the $\beta$ values become unstable.

:::example Fit by hand
Points (1,2), (2,3), (3,7). $\bar x=2,\ \bar y=4$. $\beta_1=\frac{(-1)(-2)+0+(1)(3)}{1+0+1}=2.5$. $\beta_0=4-5=-1$. Line: $\hat y=2.5x-1$.
:::

:::example No intercept (GATE 2025)
Points $(-1,1),(2,-5),(3,5)$. $w=\frac{-1-10+15}{1+4+9}=\frac4{14}=0.286$.
:::
???
Q nat 2 = 1.5 ~0.001
Fit $y=\beta_0+\beta_1x$ to (0,1), (1,2), (2,4). Find $\beta_1$. (one decimal)
> $\bar x=1$. $\beta_1=\frac{(-1)(1-\bar y)+(1)(4-\bar y)}{2}=\frac32$.
%% 1.5
Q nat 2 = 2.4 ~0.001
Fit $y=wx$ (no intercept) to (1,2), (2,5), (0,3). Find $w$. (one decimal)
> $w=\frac{\sum xy}{\sum x^2}=\frac{2+10+0}{1+4+0}=2.4$.
%% 12/5
Q msq 2
For least squares with an intercept, which are always true?
* The residuals add up to zero
* The line passes through $(\bar x,\bar y)$
- Every point lies on the line
* The residual vector is perpendicular to every column of $X$
> These come from the normal equation $X^T(y-X\beta)=0$.
Q mcq 1
In simple linear regression the correlation is $r=-0.8$. Then $R^2$ is
- $-0.8$
- $0.8$
* $0.64$
- $0.36$
> $R^2=r^2$.

@@ ml-ridge | ML | Ridge regression | 60
@why Regularisation is a favourite concept question.
@videos Q81RR3yKn30,NGf0voTMlcs,Xm2C_gTAl8c
@book islp|Chapter 6
## The idea
Big weights usually mean overfitting. Ridge adds a **fine for big weights**.

$$\text{minimise}\quad \|y-X\beta\|^2+\lambda\|\beta\|^2$$

$$\beta_{ridge}=(X^TX+\lambda I)^{-1}X^Ty$$

{{fig:ridge}}

- $\lambda=0$: ordinary least squares.
- $\lambda\to\infty$: weights go towards 0 (flat model).
- Bias goes up, variance goes down. Choose $\lambda$ with cross-validation.
- $X^TX+\lambda I$ is **always invertible** for $\lambda>0$, even with more features than samples.
- Do not penalise the intercept. Scale the features first.

| | Ridge (L2) | Lasso (L1) |
|---|---|---|
| Penalty | $\lambda\sum\beta_j^2$ | $\lambda\sum\lvert\beta_j\rvert$ |
| Weights | Small, but rarely exactly 0 | Some become **exactly 0** |
| Good for | Correlated features | Choosing features |
| Formula | Closed form | No closed form |

**One feature, no intercept:** $w=\dfrac{\sum x_iy_i}{\sum x_i^2+\lambda}$

:::example Loss value
$w=(-3,4)$, $x=(1,2)$, true $y=3$, absolute error and $\lambda=0.2$. Prediction $=-3+8=5$. Error $=2$. Penalty $=0.2\times(9+16)=5$. Total $=7$. (GATE 2026)
:::
???
Q nat 2 = 2
One feature, no intercept: $\sum xy=24$, $\sum x^2=10$, $\lambda=2$. Find the ridge weight.
> $24/12=2$.
%% 24/12
Q mcq 1
When $\lambda$ increases in ridge regression, the training error
- always decreases
* does not decrease
- becomes zero
- is not affected
> The model fits the training data less closely, so the training error stays the same or rises.
Q msq 2
Which are true about ridge regression with $\lambda>0$?
* It has a unique solution
* It can reduce variance
- It sets many weights exactly to zero
* It uses the squared L2 norm of the weights
> Exact zeros are a feature of lasso.

@@ ml-logreg | ML | Logistic regression | 70
@why It gives probabilities, and it is also a one-neuron neural network.
@videos yIYKR4sgzI8,vN5cNN2-HWE,BfKanl1aSG0
@book islp|Chapter 4
## The idea
We want a probability between 0 and 1, but a line gives any number. So we bend the line with the **sigmoid**.

{{fig:sigmoid}}

$$P(y=1\mid x)=\sigma(w^Tx+b)=\frac1{1+e^{-(w^Tx+b)}}$$

Despite the name, it is a **classification** method.

## Odds and log-odds
$$\text{odds}=\frac p{1-p},\qquad \ln\frac p{1-p}=w^Tx+b$$

So if $x_1$ goes up by 1, the odds are **multiplied by** $e^{w_1}$.

## Decision boundary
Predict 1 if $p\ge0.5$, which means $w^Tx+b\ge0$. The boundary is a **straight line** (hyperplane).

## Training
Minimise the cross-entropy (log loss):

$$L=-\sum\big[y\ln\hat p+(1-y)\ln(1-\hat p)\big]$$

- It is convex, so there is no bad local minimum.
- There is no closed form. Use gradient descent.
- Gradient for one example: $(\hat p-y)\,x$. Easy to remember: **error × input**.
- If the classes are perfectly separable, the weights grow without limit. Use regularisation.

:::example Use the model
$b=-3,\ w=2$. For $x=2$: $z=1$, $p=\frac1{1+e^{-1}}=0.731$. The boundary is at $x=1.5$.
:::
???
Q nat 1 = 0.5
$w=(1,-2)$, $b=3$. Find $P(y=1)$ at $x=(1,2)$. (one decimal)
> $z=1-4+3=0$, and $\sigma(0)=0.5$.
%% .5
Q nat 2 = 4
The probability of success is 0.8. What are the odds of success?
> $0.8/0.2=4$.
%% round(.8/.2,6)
Q mcq 2
A feature has weight $\ln 3$. If it increases by 2, the odds are multiplied by
- 3
- 6
* 9
- $\ln 9$
> $e^{2\ln3}=9$.
Q msq 1
Which are true about logistic regression?
* Its decision boundary is linear in the features
* Its loss is convex
- It has a closed-form solution like linear regression
- It is used to predict any real number
> It outputs a probability and is trained iteratively.

@@ ml-knn | ML | k-nearest neighbours | 50
@why Easy numerical question: compute distances and vote.
@videos HVXime0nQeI
@book islp|Chapters 2 and 3
## The idea
"Tell me who your neighbours are and I will tell you who you are."

{{fig:knn}}

1. Compute the distance from the new point to **all** training points.
2. Take the $k$ nearest.
3. Classification: majority vote. Regression: average.

There is no training. It only stores the data (**lazy learner**). Prediction is slow: $O(nd)$ for each query.

## Distances
- Euclidean: $\sqrt{\sum(a_i-b_i)^2}$
- Manhattan: $\sum|a_i-b_i|$
- Minkowski: $\left(\sum|a_i-b_i|^p\right)^{1/p}$ ($p=1$ Manhattan, $p=2$ Euclidean)

## Choosing k
| Small $k$ | Large $k$ |
|---|---|
| Wiggly boundary | Smooth boundary |
| Low bias, high variance | High bias, low variance |

- $k=1$: training error is 0 (if no two identical points have different labels).
- $k=n$: always predicts the majority class.
- Use an odd $k$ for two classes to avoid ties.
- **Scale the features first.** In many dimensions all points become far apart (**curse of dimensionality**) and kNN gets weak.

:::example Vote
Distances and labels: 1.0 (A), 1.4 (B), 2.0 (B), 2.2 (A), 2.5 (A). $k=1$ → A. $k=3$ → B. $k=5$ → A.
:::
???
Q nat 1 = 7
Find the Manhattan distance between (1, 2, 3) and (4, 0, 5).
> $3+2+2=7$.
%% 7
Q nat 2 = 20
Regression with $k=3$. Data (x,y): (1,10), (2,20), (3,30), (10,100). Predict $y$ at $x=2$.
> Nearest are 1, 2, 3 → average 20.
%% 20
Q mcq 1
Increasing $k$ in kNN usually
- increases variance
* increases bias
- makes training slower
- gives zero training error
> Averaging over more points makes the model smoother.

@@ ml-nb | ML | Naive Bayes classifier | 70
@why It is Bayes theorem with a table. Practise one full example.
@videos O2L2Uv9pdDA,H3EjCKtlVog
@book mitchell|Chapter 6
@book islp|Chapter 4
## The idea
Pick the class with the highest probability given the features:

$$\hat y=\arg\max_c\ P(c)\prod_jP(x_j\mid c)$$

It is **naive** because it assumes the features are **independent given the class**. This is often false, but it still works well.

You do not need the denominator $P(x)$, because it is the same for every class.

:::example Spam
$P(spam)=0.4$. The word "free" appears in 50% of spam and 5% of normal mail. "Meeting" appears in 10% of spam and 40% of normal mail. A mail contains both.

- Spam: $0.4\times0.5\times0.1=0.02$
- Normal: $0.6\times0.05\times0.4=0.012$

Predict spam. The real probability: $\frac{0.02}{0.032}=0.625$.
:::

## The zero problem
If a word never appeared in a class, one zero kills the whole product. Fix with **Laplace smoothing**:

$$P(x_j=v\mid c)=\frac{\text{count}+1}{\text{class count}+V}$$

$V$ = number of possible values of that feature.

## Gaussian Naive Bayes
For numbers, assume a normal curve for each feature in each class. You need one mean and one variance for each.

## Count the parameters
Two classes, $d$ binary features: $2d$ (one for each feature in each class) $+1$ (prior) $=2d+1$. Without the naive assumption you would need $2(2^d-1)+1$.

## Error of the Bayes rule
At a point $x$, the probability of error is $1-\max_cP(c\mid x)$.
???
Q nat 2 = 21
How many parameters does Naive Bayes need for 10 binary features and 2 classes?
> $2\times10+1=21$.
%% 21
Q nat 2 = 0.4 ~0.005
$P(y_1)=\frac13$, $P(y_2)=\frac23$, $P(x\mid y_1)=\frac34$, $P(x\mid y_2)=\frac14$. Find the probability of misclassifying $x$. (one decimal)
> Scores $\frac14$ and $\frac16$. $P(y_1\mid x)=0.6$, so the error is 0.4.
%% (1/6)/(1/4+1/6)
Q nat 2 = 0.1 ~0.001
A feature has 3 possible values. In class C with 7 examples, value "red" never appears. Find $P(red\mid C)$ with Laplace (add-one) smoothing. (one decimal)
> $\frac{0+1}{7+3}=0.1$.
%% .1
Q mcq 1
The "naive" assumption is that features are
- independent
* conditionally independent given the class
- normally distributed
- equally important
> The independence is inside each class.

@@ ml-lda | ML | Linear discriminant analysis | 70
@why Named in the syllabus and asked as a concept or a small numerical.
@videos azXCzI57Yfc
@book islp|Chapter 4
@book bishop|Chapter 4
## Two views of LDA
**View 1 (Fisher):** find a direction $w$ to project the data so that the class means are **far apart** and each class is **tight**.

{{fig:lda}}

$$J(w)=\frac{w^TS_Bw}{w^TS_Ww}\qquad w\propto S_W^{-1}(\mu_1-\mu_2)$$

- $S_B=(\mu_1-\mu_2)(\mu_1-\mu_2)^T$: between-class scatter (rank 1 for two classes)
- $S_W=\sum_{class}\sum(x-\mu_c)(x-\mu_c)^T$: within-class scatter
- $w$ is the top eigenvector of $S_W^{-1}S_B$

With $C$ classes you get at most $\min(C-1,\,d)$ directions.

**View 2 (Bayes):** assume each class is normal with **its own mean** but the **same covariance** $\Sigma$. Then the best boundary is a straight line.

$$\delta_c(x)=x^T\Sigma^{-1}\mu_c-\tfrac12\mu_c^T\Sigma^{-1}\mu_c+\ln\pi_c$$

Choose the class with the largest $\delta_c$. If each class has its own covariance, the boundary is a curve: that is **QDA**.

If $\Sigma=\sigma^2I$ and the priors are equal, LDA simply picks the **nearest mean**.

| | LDA | PCA |
|---|---|---|
| Uses labels? | Yes | No |
| Looks for | Best class separation | Most variance |

:::example Find the direction
$\mu_1=(3,2),\ \mu_2=(1,1)$, $S_W=\begin{pmatrix}2&0\\0&1\end{pmatrix}$. $w\propto\begin{pmatrix}0.5&0\\0&1\end{pmatrix}\begin{pmatrix}2\\1\end{pmatrix}=\begin{pmatrix}1\\1\end{pmatrix}$.
:::
???
Q nat 1 = 3
There are 4 classes and 10 features. What is the maximum number of LDA directions?
> $\min(4-1,10)=3$.
%% 3
Q nat 2 = 5
One feature, equal priors, equal variances. Class means are 2 and 8. Where is the decision boundary?
> In the middle: 5.
%% 5
Q msq 2
Which are true?
* LDA is supervised
* LDA assumes the same covariance for all classes
- PCA uses class labels
* QDA can give a curved boundary
> PCA looks only at the features.

@@ ml-svm | ML | Support vector machines | 100
@why Margin and support vector questions are frequent 2-mark questions.
@videos efR1C6CvhmE,NDqACjz5j8g,BpcDcvARbUQ,Toet3EiSFcM
@book islp|Chapter 9
@book bishop|Chapter 7
## The idea
Many lines can separate two classes. SVM picks the one with the **widest street** between them.

{{fig:svm}}

- Boundary: $w^Tx+b=0$
- Edges of the street: $w^Tx+b=\pm1$
- **Width of the street (margin) $=\dfrac2{\|w\|}$.** Distance from the boundary to one edge $=\dfrac1{\|w\|}$. Read the question to see which one it calls "margin".
- **Support vectors:** points on the edge. Only they decide the line. Remove other points and nothing changes.

## Hard margin
$$\min\ \tfrac12\|w\|^2\quad\text{subject to}\quad y_i(w^Tx_i+b)\ge1$$

## Soft margin
Real data overlaps. Allow some mistakes $\xi_i\ge0$ with a cost $C$:

$$\min\ \tfrac12\|w\|^2+C\sum\xi_i$$

| Large $C$ | Small $C$ |
|---|---|
| Few mistakes allowed, narrow street | More mistakes allowed, wide street |
| Low bias, high variance | High bias, low variance |

**Hinge loss:** $\max(0,\,1-y\,f(x))$. It is zero only when the point is correct **and** outside the street.

- $\xi=0$: fine. $0<\xi\le1$: inside the street but on the correct side. $\xi>1$: wrong side.

## Kernel trick
If a line cannot separate the data, move it to a higher dimension. The solution needs only dot products, so a **kernel** $K(x,z)=\phi(x)^T\phi(z)$ gives the result without computing $\phi$.

- Linear: $x^Tz$. Polynomial: $(x^Tz+c)^d$. RBF: $e^{-\gamma\|x-z\|^2}$.
- Dual solution: $w=\sum\alpha_iy_ix_i$, with $\alpha_i>0$ only for support vectors, and $\sum\alpha_iy_i=0$.

:::example Two points
Class $+$: (3,3). Class $-$: (1,1). The street is as wide as the distance between them: $\sqrt8=2\sqrt2$. The boundary passes through the middle (2,2): $x_1+x_2=4$. With $w=(\frac12,\frac12)$ and $b=-2$, the values at the points are $+1$ and $-1$ ✓.
:::
???
Q nat 2 = 0.4 ~0.001
A hard-margin SVM has $w=(3,4)$. Find the width of the margin $2/\|w\|$. (one decimal)
> $2/5=0.4$.
%% .4
Q nat 1 = 1.5 ~0.001
$y=-1$ and $f(x)=0.5$. Find the hinge loss. (one decimal)
> $\max(0,1+0.5)=1.5$.
%% 1.5
Q mcq 1
You remove a training point that is **not** a support vector and train a hard-margin SVM again. The boundary
* does not change
- moves towards that point
- moves away from that point
- cannot be found
> Only support vectors decide the boundary.
Q msq 2
Which are true for a soft-margin SVM?
* A smaller $C$ usually gives a wider margin
- A larger $C$ means more regularisation
* A point with $\xi_i>1$ is misclassified
* The kernel trick lets us use very high-dimensional features
> A larger $C$ cares more about errors, so it means **less** regularisation.

@@ ml-tree | ML | Decision trees | 90
@why Entropy and information gain numericals are very common.
@videos _L39rN6gz7Y,wpNl-JwwplA,YtebGVx-Fxw
@book islp|Chapter 8
@book mitchell|Chapter 3
## The idea
Ask yes/no questions one by one, like the game "20 questions". Choose the question that makes the groups **most pure**.

{{fig:dtree}}

## How impure is a group?
With class shares $p_1,p_2,\dots$:

$$\text{Entropy}=-\sum p_i\log_2p_i\qquad \text{Gini}=1-\sum p_i^2$$

| Group | Entropy | Gini |
|---|---|---|
| All one class | 0 | 0 |
| 50–50 | 1 (max for two classes) | 0.5 (max) |
| 1 : 3 | 0.811 | 0.375 |
| 1 : 2 | 0.918 | 0.444 |

With $c$ classes the largest entropy is $\log_2c$.

## Information gain
$$IG=\text{Entropy(parent)}-\sum_{child}\frac{n_{child}}{n}\text{Entropy(child)}$$

Pick the feature with the **largest** gain. ID3 uses gain. CART uses Gini and makes only two-way splits. C4.5 uses **gain ratio**, because plain gain prefers features with many values (like an ID number).

:::example Compute a gain
Parent: 5 yes, 5 no → entropy 1. The split gives left (4 yes, 1 no) and right (1 yes, 4 no). Each child has entropy $0.722$. $IG=1-0.722=0.278$.
:::

## Overfitting
A full tree remembers the training data. Stop early (max depth, minimum samples) or **prune** after growing.

- No feature scaling is needed. Trees do not change if you use $\log x$ instead of $x$.
- Boundaries are parallel to the axes, like a staircase.
- Trees have low bias and high variance. A **random forest** averages many trees to lower the variance.
- For regression trees, split to reduce squared error. A leaf predicts the mean.
???
Q nat 1 = 0.42 ~0.005
A node has 7 examples of class A and 3 of class B. Find the Gini impurity. (two decimals)
> $1-0.49-0.09=0.42$.
%% .42
Q nat 2 = 0.31 ~0.01
Parent: 4 positive, 4 negative. The split gives (4+, 2−) and (0+, 2−). Find the information gain. (two decimals; entropy of 1:2 is 0.918)
> $1-\frac68\times0.918-0=0.311$.
%% 1-.75*0.9183
Q mcq 1
What is the largest entropy of a node with 4 classes?
- 1
* 2
- 4
- 0.75
> $\log_24=2$.
Q msq 2
Which are true for decision trees?
* They do not need feature scaling
- Deeper trees always do better on test data
* Pruning reduces variance
* Information gain is never negative
> Deep trees overfit.

@@ ml-mlp | ML | Neural networks: perceptron, MLP, backpropagation | 120
@why Counting weights and one small forward/backward pass are standard questions.
@videos aircAruvnKk,IHZwWFHWa-w,CqOfi41LfDw,IN2XmBhILt4
@book d2l|Chapters 3 to 5
@book bishop|Chapter 5
## One neuron
Multiply inputs by weights, add a bias, pass through an activation function:

$$a=g(w^Tx+b)$$

A single perceptron makes a straight boundary. It can learn AND and OR but **not XOR**.

**Perceptron rule:** if a point is wrong, $w\leftarrow w+y\,x$ and $b\leftarrow b+y$ (with $y=\pm1$).

## Layers
{{fig:mlp}}

A **feed-forward** network sends signals only forward: input → hidden layers → output. No loops.

**Count parameters:** between a layer with $m$ and a layer with $n$ neurons: $m\times n$ weights $+\,n$ biases.

:::example Count
Layers 4 – 5 – 3: $(4\times5+5)+(5\times3+3)=25+18=43$. Without biases: $20+15=35$.
:::

## Activation functions
| Name | Formula | Derivative | Note |
|---|---|---|---|
| Sigmoid | $\frac1{1+e^{-z}}$ | $a(1-a)$, max 0.25 | Small slopes: vanishing gradient |
| tanh | $\frac{e^z-e^{-z}}{e^z+e^{-z}}$ | $1-a^2$ | Between $-1$ and 1 |
| ReLU | $\max(0,z)$ | 1 if $z>0$, 0 if $z<0$ | Fast, but neurons can "die" |
| Softmax | $\frac{e^{z_i}}{\sum e^{z_j}}$ | | Outputs add up to 1; many classes |

Without a non-linear activation, many layers are equal to **one** linear layer.

## Training
1. **Forward:** compute the output and the loss.
2. **Backward:** use the chain rule from output to input to get each gradient.
3. **Update:** $w\leftarrow w-\eta\dfrac{\partial L}{\partial w}$

:::example Backpropagation by hand
$x=2,\ w_1=3,\ w_2=4$. $h=\text{ReLU}(w_1x)=6$, $\hat y=w_2h=24$, target $20$, $L=\frac12(\hat y-y)^2$.

- $\partial L/\partial\hat y=4$
- $\partial L/\partial w_2=4\cdot h=24$
- $\partial L/\partial w_1=4\cdot w_2\cdot1\cdot x=32$
:::

- **Batch** GD uses all data for one step, **stochastic** uses one example, **mini-batch** uses a few.
- One **epoch** = one pass over all data. Updates in one epoch = $\lceil n/\text{batch size}\rceil$.
- Do not start all weights at the same value. The neurons would stay identical.
???
Q nat 2 = 135
A network has layers of 30, 4, 3 and 1 neurons with no biases. How many weights are there?
> $120+12+3=135$.
%% 135
Q nat 2 = 0
$u=2,v=3$. $h=\text{ReLU}(u-v)$ and $y=5h$. Find $\partial y/\partial u$.
> $u-v=-1<0$, so ReLU is off and the slope is 0.
%% 0
Q nat 1 = 32
There are 1000 examples and the batch size is 32. How many weight updates happen in one epoch? (count the last, smaller batch)
> $\lceil1000/32\rceil=32$.
%% ceil(1000/32)
Q msq 2
Which are true?
* A single perceptron cannot learn XOR
* The largest slope of the sigmoid is 0.25
- ReLU is differentiable everywhere
* An MLP with only linear activations is a linear model
> ReLU has a corner at 0.

@@ ml-kmeans | ML | Clustering: k-means and k-medoids | 80
@why One iteration by hand is a typical question.
@videos 4b5d3muPQmA,ChBxx4aR-bY,FosEwkYIGmU
@book islp|Chapter 12
@book han|Chapter 10
## The idea
Put similar points in the same group, without labels.

## k-means
{{fig:kmeans}}

1. Choose $k$ starting centres.
2. **Assign** each point to the nearest centre.
3. **Update** each centre to the mean of its points.
4. Repeat until nothing changes.

It minimises the within-cluster sum of squares $\sum_{c}\sum_{x\in c}\|x-\mu_c\|^2$.

- The cost **never goes up**, so it always stops. But it may stop at a **local** minimum. Run it many times, or use k-means++.
- You must choose $k$. The **elbow method** looks for the bend in the cost curve. (More clusters always lowers the best cost, down to 0 at $k=n$.)
- Cost: $O(nkd)$ for each iteration.
- Works well for round groups of similar size. Sensitive to outliers. Scale the features.
- The boundary between two clusters is a straight line, so each cluster region is **convex**. If two points are in a cluster, every point between them is too.

:::example One iteration
Points 1, 2, 9, 12. Centres 1 and 9. Groups: {1,2} and {9,12}. New centres: 1.5 and 10.5. Next round: same groups, so stop. Cost: $0.5+4.5=5$.
:::

## k-medoids (PAM)
The centre must be a **real data point** (the medoid): the point with the smallest total distance to the others in its group.

| | k-means | k-medoids |
|---|---|---|
| Centre | Mean (maybe not a data point) | A real point |
| Outliers | Sensitive | **Robust** |
| Distance | Squared Euclidean | Any |
| Speed | Fast | Slower |
???
Q nat 2 = 12
Points 2, 4, 10, 12, 14 with starting centres 2 and 14. After one full iteration of k-means, what is the larger centre?
> 10 is nearer to 14. Groups {2,4} and {10,12,14}. Mean $=12$.
%% 12
Q nat 2 = 3
One cluster contains 1, 2, 3, 4, 100. Which point is the medoid (absolute distance)?
> The median point has the smallest total distance: 3.
%% min([1,2,3,4,100],key=lambda m:sum(abs(m-x) for x in [1,2,3,4,100]))
Q msq 2
Which are true about k-means?
* The cost does not increase in any iteration
- It always finds the global minimum
* The result can depend on the starting centres
* It is sensitive to outliers
> It only promises a local minimum.

@@ ml-hier | ML | Hierarchical clustering | 60
@why "Which clusters merge first?" and linkage definitions are asked almost every year.
@videos 7xHsRkOdVwo,tXYAdGn-SuM,0A0wtto9wHU
@book islp|Chapter 12
@book han|Chapter 10
## The idea
Build a family tree of points. You do not need to choose $k$ first. Cut the tree later at any height.

{{fig:dendro}}

- **Bottom-up (agglomerative):** each point starts alone. Join the two closest clusters again and again.
- **Top-down (divisive):** start with one cluster and keep splitting.

$n$ points need exactly $n-1$ merges.

## Distance between two clusters (linkage)
| Linkage | Distance | Shape |
|---|---|---|
| **Single** | **Smallest** pair distance | Long chains (chaining effect) |
| **Complete** | **Largest** pair distance | Compact, round |
| **Average** | Mean of all pairs | In between |
| Centroid | Distance between means | Can cause inversions |
| Ward | Increase in squared error | Similar sizes |

At each step you always merge the pair of clusters with the **smallest linkage distance**. The linkage only changes how that distance is measured.

:::example Points 1, 3, 7, 12
- Closest: 1 and 3 (distance 2) → {1,3}
- **Single:** {1,3}–7 is 4, 7–12 is 5 → merge {1,3,7} at 4, then 12 at 5.
- **Complete:** {1,3}–7 is 6, 7–12 is 5 → merge {7,12} at 5, then all at 11.

Different linkage, different tree.
:::
???
Q nat 2 = 3
Points on a line: 2, 5, 9, 15. With single linkage, at what distance does the **first** merge happen?
> 2 and 5: distance 3.
%% 3
Q nat 2 = 6
Same points 2, 5, 9, 15 with complete linkage. At what distance does the **second** merge happen?
> After {2,5}, the distance to 9 is $9-2=7$ (the farthest pair). 9 and 15 are 6 apart. The smaller is 6, so {9,15} merge.
%% 6
Q mcq 1
Complete linkage uses which distance between two clusters?
- Smallest pair distance
* Largest pair distance
- Average pair distance
- Distance between centroids
> Complete = the farthest pair.
Q nat 1 = 9
How many merges are needed to join 10 points into one cluster?
> $n-1=9$.
%% 9

@@ ml-pca | ML | Principal component analysis | 90
@why PCA joins linear algebra, statistics and ML. Asked every year.
@videos FgakZw6K1QQ,HMOI_lkzW08
@book islp|Chapter 12
@book mml|Chapter 10
## The idea
You take a photo of a 3D object. You choose the angle that shows the most. PCA finds the directions in which the data **spreads the most** and drops the others.

{{fig:pca}}

## Steps
1. Subtract the mean from each feature (scale too, if the units differ).
2. Compute the covariance matrix $S=\frac1nX^TX$ (some books use $n-1$).
3. Find its eigenvalues $\lambda_1\ge\lambda_2\ge\dots$ and unit eigenvectors.
4. Keep the top $k$ eigenvectors $W$. New data: $Z=XW$.

## Facts
- The eigenvector gives the **direction**. The eigenvalue gives the **variance** along it.
- Principal components are **perpendicular** to each other, and the new features are uncorrelated.
- Total variance $=\sum\lambda_i$ = trace of $S$.
- Variance explained by the first $k$: $\dfrac{\lambda_1+\dots+\lambda_k}{\lambda_1+\dots+\lambda_d}$
- The same direction gives the **smallest reconstruction error**. The average squared error is the sum of the dropped eigenvalues.
- With SVD $X=U\Sigma V^T$: the components are the columns of $V$, and $\lambda_i=\sigma_i^2/n$.
- PCA is unsupervised and linear. At most $\min(n-1,d)$ components have non-zero variance.

:::example Two features
$S=\begin{pmatrix}5&4\\4&5\end{pmatrix}$. Eigenvalues 9 and 1. First component $\frac1{\sqrt2}(1,1)$. It explains $9/10=90\%$ of the variance.
:::
???
Q nat 2 = 80
The eigenvalues of a covariance matrix are 6, 2, 1.5 and 0.5. What percentage of the variance do the first two components explain?
> $8/10=80\%$.
%% 80
Q nat 2 = 2
$S=\begin{pmatrix}3&1\\1&3\end{pmatrix}$. The data is reduced to one component. Find the average squared reconstruction error.
> Eigenvalues are 4 and 2. The dropped one is 2.
%% 2
Q mcq 1
The angle between the 2nd and the 5th principal components is
- 0°
- 45°
* 90°
- it depends on the data
> Eigenvectors of a symmetric matrix are perpendicular.
Q msq 2
Which are true about PCA?
* It is unsupervised
- It always improves classification accuracy
* The new features are uncorrelated
* Scaling the features can change the result
> The direction with the most variance may not be the one that separates the classes.
