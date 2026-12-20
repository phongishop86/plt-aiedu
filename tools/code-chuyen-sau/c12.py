import re
def cong(*so):                                  # "công cụ" tác tử được dùng
    return sum(so)
def tac_tu(viec, han_muc=1000):
    nhat_ky = []
    so = [int(x) for x in re.findall(r"\d+", viec)]   # 1. Quan sát
    if "tổng" in viec:                                # 2. Suy nghĩ: chọn công cụ
        kq = cong(*so)                                # 3. Hành động
        nhat_ky.append(f"Dùng công cụ cộng: {so} = {kq}")
        if kq > han_muc:                              # 4. Tự kiểm tra
            nhat_ky.append(f"Vượt hạn mức {han_muc} → dừng, chờ người duyệt")
        else:
            nhat_ky.append("Trong hạn mức → gửi kết quả")
    return nhat_ky
for dong in tac_tu("Tính tổng hóa đơn 450, 320 và 280"):
    print(dong)
