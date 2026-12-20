import numpy as np
rng = np.random.default_rng(0)
X = np.array([[0,0],[0,1],[1,0],[1,1]]); y = np.array([[0],[1],[1],[0]])  # XOR
W1, b1 = rng.normal(size=(2,4)), np.zeros(4)
W2, b2 = rng.normal(size=(4,1)), np.zeros(1)
sig = lambda z: 1/(1+np.exp(-z))
for i in range(5000):
    h = sig(X@W1 + b1); out = sig(h@W2 + b2)        # lan truyền xuôi
    d2 = (out - y)*out*(1-out); d1 = d2@W2.T*h*(1-h)  # lan truyền ngược
    W2 -= 0.5*h.T@d2; b2 -= 0.5*d2.sum(0)
    W1 -= 0.5*X.T@d1; b1 -= 0.5*d1.sum(0)
print(out.round(2).ravel())
