from sklearn.datasets import load_digits
from sklearn.model_selection import train_test_split
from sklearn.neural_network import MLPClassifier
X, y = load_digits(return_X_y=True)            # 1.797 ảnh chữ số 8x8
Xtr, Xte, ytr, yte = train_test_split(X/16, y, test_size=0.25, random_state=0)
m = MLPClassifier(hidden_layer_sizes=(64,), max_iter=500,
                  random_state=0).fit(Xtr, ytr)
print("Độ chính xác:", round(m.score(Xte, yte), 3))
print("Đoán 10 ảnh đầu:", m.predict(Xte[:10]))
print("Đáp án thật:    ", yte[:10])
