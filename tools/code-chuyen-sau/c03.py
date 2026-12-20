# (giờ tự học mỗi ngày, số buổi vắng) -> 1 = đậu, 0 = rớt
data = [((1, 5), 0), ((2, 4), 0), ((1, 2), 0), ((3, 5), 0),
        ((4, 1), 1), ((5, 2), 1), ((6, 0), 1), ((3, 0), 1)]
w1, w2, b, lr = 0.0, 0.0, 0.0, 0.1
for vong in range(20):
    for (x1, x2), y in data:
        du_doan = 1 if w1*x1 + w2*x2 + b > 0 else 0
        sai = y - du_doan              # 0 nếu đúng, ±1 nếu sai
        w1 += lr*sai*x1; w2 += lr*sai*x2; b += lr*sai
print(f"w1={w1:.1f}  w2={w2:.1f}  b={b:.1f}")
for x1, x2 in [(5, 1), (2, 3)]:
    print((x1, x2), "đậu" if w1*x1 + w2*x2 + b > 0 else "rớt")
