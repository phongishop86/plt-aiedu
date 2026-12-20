import random
random.seed(0)
# Hành lang 6 ô, robot ở ô 0, kho báu ở ô 5. Hành động: 0 = trái, 1 = phải
Q = [[0.0, 0.0] for _ in range(6)]
for tap in range(200):
    o = 0
    while o != 5:
        a = random.randint(0, 1) if random.random() < 0.3 else Q[o].index(max(Q[o]))
        moi = max(0, o - 1) if a == 0 else o + 1
        thuong = 10 if moi == 5 else -1                  # mỗi bước tốn 1 điểm
        Q[o][a] += 0.5 * (thuong + 0.9 * max(Q[moi]) - Q[o][a])
        o = moi
print("Chính sách học được:", " ".join("→" if q[1] > q[0] else "←" for q in Q[:5]))
