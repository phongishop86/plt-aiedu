/* Tự sinh bởi tools/build_code_chuyen_sau.py — không sửa tay. */
window.CS_CODE = {
 "c02": {
  "code": "LUAT = [\n    ({\"có lông\", \"sủa\"}, \"chó\"),\n    ({\"có lông\", \"kêu meo\"}, \"mèo\"),\n    ({\"có lông vũ\", \"biết bay\"}, \"chim\"),\n    ({\"sống dưới nước\", \"có vây\"}, \"cá\"),\n]\ndef doan(dac_diem):\n    for dieu_kien, ket_luan in LUAT:\n        if dieu_kien <= dac_diem:   # mọi điều kiện đều đúng\n            return ket_luan\n    return \"chưa biết, cần thêm luật\"\n\nprint(doan({\"có lông\", \"kêu meo\", \"bốn chân\"}))\nprint(doan({\"có lông vũ\", \"biết bay\"}))\nprint(doan({\"có vảy\", \"bò sát đất\"}))",
  "out": "mèo\nchim\nchưa biết, cần thêm luật"
 },
 "c03": {
  "code": "# (giờ tự học mỗi ngày, số buổi vắng) -> 1 = đậu, 0 = rớt\ndata = [((1, 5), 0), ((2, 4), 0), ((1, 2), 0), ((3, 5), 0),\n        ((4, 1), 1), ((5, 2), 1), ((6, 0), 1), ((3, 0), 1)]\nw1, w2, b, lr = 0.0, 0.0, 0.0, 0.1\nfor vong in range(20):\n    for (x1, x2), y in data:\n        du_doan = 1 if w1*x1 + w2*x2 + b > 0 else 0\n        sai = y - du_doan              # 0 nếu đúng, ±1 nếu sai\n        w1 += lr*sai*x1; w2 += lr*sai*x2; b += lr*sai\nprint(f\"w1={w1:.1f}  w2={w2:.1f}  b={b:.1f}\")\nfor x1, x2 in [(5, 1), (2, 3)]:\n    print((x1, x2), \"đậu\" if w1*x1 + w2*x2 + b > 0 else \"rớt\")",
  "out": "w1=0.3  w2=-0.4  b=0.0\n(5, 1) đậu\n(2, 3) rớt"
 },
 "c04": {
  "code": "import numpy as np\nrng = np.random.default_rng(0)\nX = np.array([[0,0],[0,1],[1,0],[1,1]]); y = np.array([[0],[1],[1],[0]])  # XOR\nW1, b1 = rng.normal(size=(2,4)), np.zeros(4)\nW2, b2 = rng.normal(size=(4,1)), np.zeros(1)\nsig = lambda z: 1/(1+np.exp(-z))\nfor i in range(5000):\n    h = sig(X@W1 + b1); out = sig(h@W2 + b2)        # lan truyền xuôi\n    d2 = (out - y)*out*(1-out); d1 = d2@W2.T*h*(1-h)  # lan truyền ngược\n    W2 -= 0.5*h.T@d2; b2 -= 0.5*d2.sum(0)\n    W1 -= 0.5*X.T@d1; b1 -= 0.5*d1.sum(0)\nprint(out.round(2).ravel())",
  "out": "[0.01 0.97 0.97 0.04]"
 },
 "c05": {
  "code": "from sklearn.datasets import make_moons\nfrom sklearn.model_selection import train_test_split\nfrom sklearn.neural_network import MLPClassifier\nX, y = make_moons(n_samples=600, noise=0.35, random_state=0)\nXtr, Xte, ytr, yte = train_test_split(X, y, test_size=0.5, random_state=0)\nfor ten, n, phat in [(\"40 mẫu, không phạt\", 40, 0.0),\n                     (\"40 mẫu, có phạt  \", 40, 1.0),\n                     (\"300 mẫu          \", 300, 0.0)]:\n    m = MLPClassifier(hidden_layer_sizes=(200, 200), alpha=phat,\n                      max_iter=3000, random_state=0).fit(Xtr[:n], ytr[:n])\n    print(f\"{ten}: luyện {m.score(Xtr[:n], ytr[:n]):.2f} | thi {m.score(Xte, yte):.2f}\")",
  "out": "40 mẫu, không phạt: luyện 1.00 | thi 0.78\n40 mẫu, có phạt  : luyện 0.93 | thi 0.81\n300 mẫu          : luyện 0.92 | thi 0.85"
 },
 "c06": {
  "code": "import numpy as np\nanh = np.array([[0,0,0,9,9,9]]*6)          # ảnh 6x6: trái tối, phải sáng\nloc = np.array([[-1,0,1]]*3)               # bộ lọc tìm cạnh dọc\nra = np.zeros((4,4), dtype=int)\nfor i in range(4):\n    for j in range(4):\n        ra[i,j] = (anh[i:i+3, j:j+3] * loc).sum()   # trượt và nhân\nprint(anh[0]); print(ra)",
  "out": "[0 0 0 9 9 9]\n[[ 0 27 27  0]\n [ 0 27 27  0]\n [ 0 27 27  0]\n [ 0 27 27  0]]"
 },
 "c07": {
  "code": "from sklearn.datasets import load_digits\nfrom sklearn.model_selection import train_test_split\nfrom sklearn.neural_network import MLPClassifier\nX, y = load_digits(return_X_y=True)            # 1.797 ảnh chữ số 8x8\nXtr, Xte, ytr, yte = train_test_split(X/16, y, test_size=0.25, random_state=0)\nm = MLPClassifier(hidden_layer_sizes=(64,), max_iter=500,\n                  random_state=0).fit(Xtr, ytr)\nprint(\"Độ chính xác:\", round(m.score(Xte, yte), 3))\nprint(\"Đoán 10 ảnh đầu:\", m.predict(Xte[:10]))\nprint(\"Đáp án thật:    \", yte[:10])",
  "out": "Độ chính xác: 0.973\nĐoán 10 ảnh đầu: [2 8 2 6 6 7 1 9 8 5]\nĐáp án thật:     [2 8 2 6 6 7 1 9 8 5]"
 },
 "c08": {
  "code": "from sklearn.feature_extraction.text import TfidfVectorizer\nfrom sklearn.linear_model import LogisticRegression\ncau = [\"hàng đẹp giao nhanh\", \"rất hài lòng sẽ mua lại\", \"chất lượng tốt giá rẻ\",\n       \"đóng gói cẩn thận shop dễ thương\", \"sản phẩm tuyệt vời\", \"giao nhanh hàng tốt\",\n       \"hàng lỗi không dùng được\", \"giao chậm quá thất vọng\", \"chất lượng kém phí tiền\",\n       \"shop trả lời chậm hàng bể\", \"không giống hình rất tệ\", \"tệ không mua lại\"]\nnhan = [\"khen\"]*6 + [\"chê\"]*6\nvec = TfidfVectorizer(ngram_range=(1, 2))      # tách từ và cặp từ\nm = LogisticRegression().fit(vec.fit_transform(cau), nhan)\nmoi = [\"hàng tốt giao nhanh lắm\", \"thất vọng hàng lỗi\", \"giá rẻ nhưng giao chậm\"]\nfor c, d in zip(moi, m.predict(vec.transform(moi))):\n    print(f\"{c!r:28} -> {d}\")",
  "out": "'hàng tốt giao nhanh lắm'    -> khen\n'thất vọng hàng lỗi'         -> chê\n'giá rẻ nhưng giao chậm'     -> khen"
 },
 "c09": {
  "code": "import numpy as np\n#          [hoàng gia, nam, nữ, trái cây]\nv = {\"vua\":       [0.9, 0.8, 0.1, 0], \"hoàng hậu\": [0.9, 0.1, 0.8, 0],\n     \"đàn ông\":   [0.1, 0.9, 0.1, 0], \"phụ nữ\":    [0.1, 0.1, 0.9, 0],\n     \"quả táo\":   [0, 0, 0, 1]}\ngan = lambda a, b: np.dot(a, b) / np.linalg.norm(a) / np.linalg.norm(b)\nprint(\"vua ~ hoàng hậu:\", round(gan(v[\"vua\"], v[\"hoàng hậu\"]), 2))\nprint(\"vua ~ quả táo:  \", round(gan(v[\"vua\"], v[\"quả táo\"]), 2))\nkq = np.array(v[\"vua\"]) - v[\"đàn ông\"] + v[\"phụ nữ\"]\nung_vien = [\"hoàng hậu\", \"phụ nữ\", \"quả táo\"]\ngan_nhat = max(ung_vien, key=lambda w: gan(kq, v[w]))\nprint(\"vua - đàn ông + phụ nữ ≈\", gan_nhat)\ndiem = np.array([2.0, 0.5, 1.0])                 # điểm \"chú ý\" 3 từ\nprint(\"trọng số chú ý:\", (np.exp(diem) / np.exp(diem).sum()).round(2))",
  "out": "vua ~ hoàng hậu: 0.66\nvua ~ quả táo:   0.0\nvua - đàn ông + phụ nữ ≈ hoàng hậu\ntrọng số chú ý: [0.63 0.14 0.23]"
 },
 "c10": {
  "code": "from sklearn.feature_extraction.text import TfidfVectorizer\nfrom sklearn.metrics.pairwise import cosine_similarity\ntai_lieu = [\"Nhân viên được nghỉ phép 12 ngày mỗi năm, báo trước 3 ngày.\",\n            \"Giờ làm việc từ 8 giờ đến 17 giờ, nghỉ trưa 1 tiếng.\",\n            \"Chi phí công tác thanh toán trong 15 ngày kể từ khi về.\",\n            \"Mật khẩu máy tính phải đổi 90 ngày một lần.\"]\nhoi = \"Một năm tôi được nghỉ phép bao nhiêu ngày?\"\nvec = TfidfVectorizer().fit(tai_lieu + [hoi])\ndiem = cosine_similarity(vec.transform([hoi]), vec.transform(tai_lieu))[0]\ntot_nhat = tai_lieu[diem.argmax()]\nprint(\"Đoạn tìm được:\", tot_nhat)\nprint(\"Prompt gửi AI:\")\nprint(f\"  Chỉ dựa vào đoạn: «{tot_nhat}»\")\nprint(f\"  hãy trả lời: {hoi}\")",
  "out": "Đoạn tìm được: Nhân viên được nghỉ phép 12 ngày mỗi năm, báo trước 3 ngày.\nPrompt gửi AI:\n  Chỉ dựa vào đoạn: «Nhân viên được nghỉ phép 12 ngày mỗi năm, báo trước 3 ngày.»\n  hãy trả lời: Một năm tôi được nghỉ phép bao nhiêu ngày?"
 },
 "c11": {
  "code": "import random\nrandom.seed(0)\n# Hành lang 6 ô, robot ở ô 0, kho báu ở ô 5. Hành động: 0 = trái, 1 = phải\nQ = [[0.0, 0.0] for _ in range(6)]\nfor tap in range(200):\n    o = 0\n    while o != 5:\n        a = random.randint(0, 1) if random.random() < 0.3 else Q[o].index(max(Q[o]))\n        moi = max(0, o - 1) if a == 0 else o + 1\n        thuong = 10 if moi == 5 else -1                  # mỗi bước tốn 1 điểm\n        Q[o][a] += 0.5 * (thuong + 0.9 * max(Q[moi]) - Q[o][a])\n        o = moi\nprint(\"Chính sách học được:\", \" \".join(\"→\" if q[1] > q[0] else \"←\" for q in Q[:5]))",
  "out": "Chính sách học được: → → → → →"
 },
 "c11b": {
  "code": "import random\nrandom.seed(1)\nDICH, CHU = \"XIN CHAO AI\", \"ABCDEFGHIJKLMNOPQRSTUVWXYZ \"\ndiem = lambda s: sum(a == b for a, b in zip(s, DICH))       # độ \"khỏe\"\ndan = [\"\".join(random.choice(CHU) for _ in DICH) for _ in range(100)]\nfor the_he in range(1, 500):\n    dan.sort(key=diem, reverse=True)\n    if diem(dan[0]) == len(DICH): break\n    cha_me, con = dan[:20], []                                # chọn lọc\n    for _ in range(80):\n        a, b = random.sample(cha_me, 2); k = random.randrange(len(DICH))\n        c = list(a[:k] + b[k:])                               # lai ghép\n        if random.random() < 0.5:\n            c[random.randrange(len(c))] = random.choice(CHU)  # đột biến\n        con.append(\"\".join(c))\n    dan = cha_me + con\nprint(\"Thế hệ\", the_he, \"->\", dan[0])",
  "out": "Thế hệ 55 -> XIN CHAO AI"
 },
 "c12": {
  "code": "import re\ndef cong(*so):                                  # \"công cụ\" tác tử được dùng\n    return sum(so)\ndef tac_tu(viec, han_muc=1000):\n    nhat_ky = []\n    so = [int(x) for x in re.findall(r\"\\d+\", viec)]   # 1. Quan sát\n    if \"tổng\" in viec:                                # 2. Suy nghĩ: chọn công cụ\n        kq = cong(*so)                                # 3. Hành động\n        nhat_ky.append(f\"Dùng công cụ cộng: {so} = {kq}\")\n        if kq > han_muc:                              # 4. Tự kiểm tra\n            nhat_ky.append(f\"Vượt hạn mức {han_muc} → dừng, chờ người duyệt\")\n        else:\n            nhat_ky.append(\"Trong hạn mức → gửi kết quả\")\n    return nhat_ky\nfor dong in tac_tu(\"Tính tổng hóa đơn 450, 320 và 280\"):\n    print(dong)",
  "out": "Dùng công cụ cộng: [450, 320, 280] = 1050\nVượt hạn mức 1000 → dừng, chờ người duyệt"
 }
};
