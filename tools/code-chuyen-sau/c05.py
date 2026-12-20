from sklearn.datasets import make_moons
from sklearn.model_selection import train_test_split
from sklearn.neural_network import MLPClassifier
X, y = make_moons(n_samples=600, noise=0.35, random_state=0)
Xtr, Xte, ytr, yte = train_test_split(X, y, test_size=0.5, random_state=0)
for ten, n, phat in [("40 mẫu, không phạt", 40, 0.0),
                     ("40 mẫu, có phạt  ", 40, 1.0),
                     ("300 mẫu          ", 300, 0.0)]:
    m = MLPClassifier(hidden_layer_sizes=(200, 200), alpha=phat,
                      max_iter=3000, random_state=0).fit(Xtr[:n], ytr[:n])
    print(f"{ten}: luyện {m.score(Xtr[:n], ytr[:n]):.2f} | thi {m.score(Xte, yte):.2f}")
