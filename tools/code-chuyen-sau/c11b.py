import random
random.seed(1)
DICH, CHU = "XIN CHAO AI", "ABCDEFGHIJKLMNOPQRSTUVWXYZ "
diem = lambda s: sum(a == b for a, b in zip(s, DICH))       # độ "khỏe"
dan = ["".join(random.choice(CHU) for _ in DICH) for _ in range(100)]
for the_he in range(1, 500):
    dan.sort(key=diem, reverse=True)
    if diem(dan[0]) == len(DICH): break
    cha_me, con = dan[:20], []                                # chọn lọc
    for _ in range(80):
        a, b = random.sample(cha_me, 2); k = random.randrange(len(DICH))
        c = list(a[:k] + b[k:])                               # lai ghép
        if random.random() < 0.5:
            c[random.randrange(len(c))] = random.choice(CHU)  # đột biến
        con.append("".join(c))
    dan = cha_me + con
print("Thế hệ", the_he, "->", dan[0])
