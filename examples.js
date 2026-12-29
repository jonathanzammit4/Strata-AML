const points =
  "points = [(1,2),(2,2),(2,3),(7,4),(1.3,2.7),(2.5,2.3),(4,6),(4.4,6.6),(5,6),(4.9,5.5),(3.6,5.4),(7,3),(7.6,3.8),(8,3),(8.4,3.7),(9.4,6.5),(5,1)]";
export const examples = {
  learning: `# Illustrative errors in percent
def errors(c):
    train = 30/c + 1
    return train, train + 0.6*(c-3)**2 + 2

for c in range(1,11):
    print(c, errors(c))
print("Best", min(range(1,11), key=lambda c: errors(c)[1]))`,
  strategy: `budget, cost = 600, 3
n = budget // cost
test = n // 5
print("Development", n-test, "Test", test)
p = 0.8
print("Standard error", (p*(1-p)/test)**0.5)`,
  metrics: `scores = [.95,.85,.7,.4,.75,.55,.35,.25,.15,.05]
threshold, beta = 0.5, 1
tp = sum(s >= threshold for s in scores[:4])
fp = sum(s >= threshold for s in scores[4:])
fn, tn = 4-tp, 6-fp
print(tp, fn, fp, tn)
print("Precision", tp/(tp+fp) if tp+fp else None)
print("Recall", tp/4)
print("F beta", (1+beta**2)*tp/((1+beta**2)*tp+beta**2*fn+fp))`,
  quality: `from math import log10, inf
offset = 10
errors = [offset*((x+y)%2) for x in range(8) for y in range(8)]
mse = sum(e**2 for e in errors)/len(errors)
print(10*log10(255**2/mse) if mse else inf)`,
  svm: `# Fixed orientation, two separated classes
negative = [1,2,3,1.5,2.4]
positive = [7,8,9,7.8,8.5]
left, right = max(negative), min(positive)
boundary = (left+right)/2
print("Best boundary", boundary, "Clearance", boundary-left)`,
  pca: `from math import radians, sin, cos
points = [(-95,50),(-80,65),(-40,-10),(-52,31),(15,17)]
points += [(-x,-y) for x,y in points]
def fraction(angle):
    t = radians(angle)
    # Screen coordinates grow down
    z = [x*cos(t)-y*sin(t) for x,y in points]
    return sum(v*v for v in z)/sum(x*x+y*y for x,y in points)
print(fraction(15))
print("Best integer angle", max(range(-90,91), key=fraction))`,
  multiple: `# Centred orthonormal design
penalty = 1
slopes = [v/(1+penalty) for v in [4,2]]
print(slopes, 10 + slopes[0] + 2*slopes[1])`,
  means: `from math import dist
from statistics import mean
${points}
k = 3
centres = points[:k]
for step in range(9):
    groups = [[] for _ in centres]
    for p in points:
        j = min(range(k), key=lambda i: dist(p, centres[i]))
        groups[j].append(p)
    sse = sum(dist(p,c)**2 for c,g in zip(centres,groups) for p in g)
    print(step, sse)
    centres = [tuple(map(mean,zip(*g))) if g else c
               for g,c in zip(groups,centres)]`,
  density: `from math import dist
${points}
eps, min_pts = 1.1, 4
near = [[i for i,q in enumerate(points) if dist(p,q)<=eps+1e-10]
        for p in points]
labels = [-1]*len(points)
count = 0
for i in range(len(points)):
    if labels[i] >= 0 or len(near[i]) < min_pts:
        continue
    queue = [i]
    labels[i] = count
    for j in queue:
        for m in near[j]:
            if labels[m] == -1:
                labels[m] = count
                if len(near[m]) >= min_pts:
                    queue.append(m)
    count += 1
print(count, labels.count(-1), labels)`,
  tree: `from itertools import combinations
clusters = [[x] for x in (0,1,3,6,7,10)]
link = max  # change to min for single
while len(clusters)>1:
    d,i,j = min((link(abs(x-y) for x in clusters[i]
                      for y in clusters[j]), i,j)
                for i,j in combinations(range(len(clusters)),2))
    clusters[i].extend(clusters.pop(j))
    print(d, clusters)`,
  neuron: `from itertools import product
threshold = 0.5
for x,y in product([0,1],repeat=2):
    h1 = int(x+y >= threshold)
    h2 = int(x+y >= 1.5)
    print(x,y,int(h1-h2 >= 0.5))`,
  rnn: `from math import tanh
h, U = 0, 0.8
for x in [1]+[0]*7:
    h = tanh(x + U*h)
    print(h)`,
  lstm: `from math import tanh
f,i,o = .75,.5,.8
previous, candidate = .8,-.6
k,j = previous*f, candidate*i
c = k+j
print(c, o*tanh(c))`,
  attention: `from math import exp, sqrt
q, position, d_k = 2, 3, 1
keys = [0,1,.5,-1]
values = [1,3,2,0]
scores = [q*k/sqrt(d_k) for k in keys[:position]]
mass = [exp(s-max(scores)) for s in scores]
weights = [m/sum(mass) for m in mass]
print(weights, sum(w*v for w,v in zip(weights,values)))`,
  blocks: `from math import exp
logits, T = [3,2,1,0], 1
mass = [exp((x-max(logits))/T) for x in logits]
print([x/sum(mass) for x in mass])`,
};
