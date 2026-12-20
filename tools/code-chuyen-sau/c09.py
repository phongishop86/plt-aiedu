import numpy as np
#          [hoàng gia, nam, nữ, trái cây]
v = {"vua":       [0.9, 0.8, 0.1, 0], "hoàng hậu": [0.9, 0.1, 0.8, 0],
     "đàn ông":   [0.1, 0.9, 0.1, 0], "phụ nữ":    [0.1, 0.1, 0.9, 0],
     "quả táo":   [0, 0, 0, 1]}
gan = lambda a, b: np.dot(a, b) / np.linalg.norm(a) / np.linalg.norm(b)
print("vua ~ hoàng hậu:", round(gan(v["vua"], v["hoàng hậu"]), 2))
print("vua ~ quả táo:  ", round(gan(v["vua"], v["quả táo"]), 2))
kq = np.array(v["vua"]) - v["đàn ông"] + v["phụ nữ"]
ung_vien = ["hoàng hậu", "phụ nữ", "quả táo"]
gan_nhat = max(ung_vien, key=lambda w: gan(kq, v[w]))
print("vua - đàn ông + phụ nữ ≈", gan_nhat)
diem = np.array([2.0, 0.5, 1.0])                 # điểm "chú ý" 3 từ
print("trọng số chú ý:", (np.exp(diem) / np.exp(diem).sum()).round(2))
