LUAT = [
    ({"có lông", "sủa"}, "chó"),
    ({"có lông", "kêu meo"}, "mèo"),
    ({"có lông vũ", "biết bay"}, "chim"),
    ({"sống dưới nước", "có vây"}, "cá"),
]
def doan(dac_diem):
    for dieu_kien, ket_luan in LUAT:
        if dieu_kien <= dac_diem:   # mọi điều kiện đều đúng
            return ket_luan
    return "chưa biết, cần thêm luật"

print(doan({"có lông", "kêu meo", "bốn chân"}))
print(doan({"có lông vũ", "biết bay"}))
print(doan({"có vảy", "bò sát đất"}))
