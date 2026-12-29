import katex from "katex";
const tex = String.raw`
learning
E=\frac{\text{mistakes}}{\text{examples}}
\text{gap}=E_{\rm val}-E_{\rm train}
c^*=\arg\min_c E_{\rm val}(c)
strategy
n=\lfloor B/c\rfloor
n_{\rm train}=n-n_{\rm test}
\mathrm{SE}\approx\sqrt{\frac{\hat p(1-\hat p)}{n_{\rm test}}}
metrics
\mathrm{Pr}=\frac{TP}{TP+FP},\quad\mathrm{Rc}=\frac{TP}{TP+FN}
F_1=\frac{2\,\mathrm{Pr}\,\mathrm{Rc}}{\mathrm{Pr}+\mathrm{Rc}}
F_\beta=(1+\beta^2)\frac{\mathrm{Pr}\,\mathrm{Rc}}{\beta^2\mathrm{Pr}+\mathrm{Rc}}
\mathrm{FPR}=\frac{FP}{TN+FP}
quality
\mathrm{SSD}=\sum_i(x_i-y_i)^2
\mathrm{MSE}=\frac{\mathrm{SSD}}{N},\quad\mathrm{RMSE}=\sqrt{\mathrm{MSE}}
\mathrm{PSNR}=10\log_{10}\frac{\mathrm{MAX}^2}{\mathrm{MSE}}
knn
d=1-\frac{1}{p}\sum_{i=1}^{p}s_i
d=\sqrt{(x_1-q_1)^2+(x_2-q_2)^2}
N_k(q)=\text{the }k\text{ nearest points to }q
\hat p(\text{apple}\mid q)=\frac{\text{apple votes}}{k}
k^*=\arg\min_k E_{\rm val}(k)
svm
\hat y=\operatorname{sign}(w^\top x+b)
d=\frac{|w^\top x+b|}{\|w\|}
\min_{w,b}\ \tfrac12\|w\|^2+C\sum_i\max(0,1-y_i(w^\top x_i+b))
K(x,z)=\exp(-\gamma\|x-z\|^2)
pca
X_c=X-\mathbf{1}\mu^\top
z_i=(x_i-\mu)^\top u
S=\frac{X_c^\top X_c}{n-1},\quad Su=\lambda u
linear
m=\frac{n\sum xy-\sum x\sum y}{n\sum x^2-(\sum x)^2}
\hat y=mx+b
e_i=y_i-\hat y_i
\mathrm{MSE}=\frac1n\sum_i e_i^2
m=\frac{\sum_i(x_i-\bar x)(y_i-\bar y)}{\sum_i(x_i-\bar x)^2}
multiple
Y_i=\beta_0+\beta_1 X_{1i}+\beta_2 X_{2i}+\epsilon_i
Y=X\beta+\epsilon
\hat\beta=(X^\top X+\lambda I)^{-1}X^\top Y
descent
P\leftarrow P-\alpha\frac{dc}{dP},\quad P=w,\ \alpha=\eta,\ c=J
J(w)=\frac{(w-2)^2+(w-4)^2}{2}
J'(w)=2(w-3)
w\leftarrow w-\eta J'(w)
w_{t+1}-3=(1-2\eta)(w_t-3)
logistic
\log\frac{p}{1-p}=w^\top x
z=m(x-5)
p=\frac{1}{1+\exp(-z)}
x\ge 5+\frac{\ln(t/(1-t))}{m}
\ell=-y\ln p-(1-y)\ln(1-p)
means
j^*=\arg\min_j\|x-\mu_j\|^2
\mu_j=\frac1{|S_j|}\sum_{x\in S_j}x
\mathrm{SSE}=\sum_j\sum_{x\in S_j}\|x-\mu_j\|^2
density
N_\epsilon(p)=\{q:d(p,q)\le\epsilon\}
|N_\epsilon(p)|\ge\text{min\_pts}
S=\{0,1,2\}
tree
d(p,q)=\sqrt{\sum_i(p_i-q_i)^2}
d_{\rm single}=\min(5,4),\quad d_{\rm complete}=\max(5,4)
k=n_{\rm leaves}-n_{\rm merges\ at\ or\ below\ cut}
neuron
z=w^\top x+b
\begin{aligned}h_1&=\mathbf1[x_1+x_2\ge0.5]\\h_2&=\mathbf1[x_1+x_2\ge1.5]\end{aligned}
\hat y=\mathbf1[h_1-h_2\ge0.5]
rnn
h_t=\tanh(Wx_t+Uh_{t-1})
\hat y_t=\operatorname{softmax}(Vh_t)
L_t=-\sum_j y_{tj}\log\hat y_{tj}
lstm
\begin{aligned}f_t&=\sigma(U_fh_{t-1}+W_fx_t)\\ k_t&=c_{t-1}\odot f_t\end{aligned}
\begin{aligned}g_t&=\tanh(U_gh_{t-1}+W_gx_t)\\i_t&=\sigma(U_ih_{t-1}+W_ix_t)\end{aligned}
c_t=k_t+j_t,\quad h_t=o_t\odot\tanh(c_t)
attention
q_i=x_i W^Q,\quad k_i=x_i W^K,\quad v_i=x_i W^V
\operatorname{score}(x_i,x_j)=\frac{q_i\cdot k_j}{\sqrt{d_k}}
a_i=\sum_{j\le i}\alpha_{ij}v_j
blocks
\operatorname{MultiHead}(X)=\operatorname{Concat}(\mathrm{head}_1,\ldots,\mathrm{head}_h)W^O
z=\operatorname{LayerNorm}(X+\operatorname{MultiHead}(X))
p_j=\frac{\exp(\mathrm{logit}_j/T)}{\sum_k\exp(\mathrm{logit}_k/T)}
`;
const data = {};
let key;
for (const row of tex.trim().split("\n")) {
  if (/^[a-z]+$/.test(row)) {
    key = row;
    data[key] = [];
  } else data[key].push(row);
}
export function equation(id, j, fallback) {
  const expr = data[id]?.[j];
  return expr ? katex.renderToString(expr, { displayMode: true }) : fallback;
}
