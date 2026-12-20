from sklearn.feature_extraction.text import TfidfVectorizer
from sklearn.metrics.pairwise import cosine_similarity
tai_lieu = ["Nhân viên được nghỉ phép 12 ngày mỗi năm, báo trước 3 ngày.",
            "Giờ làm việc từ 8 giờ đến 17 giờ, nghỉ trưa 1 tiếng.",
            "Chi phí công tác thanh toán trong 15 ngày kể từ khi về.",
            "Mật khẩu máy tính phải đổi 90 ngày một lần."]
hoi = "Một năm tôi được nghỉ phép bao nhiêu ngày?"
vec = TfidfVectorizer().fit(tai_lieu + [hoi])
diem = cosine_similarity(vec.transform([hoi]), vec.transform(tai_lieu))[0]
tot_nhat = tai_lieu[diem.argmax()]
print("Đoạn tìm được:", tot_nhat)
print("Prompt gửi AI:")
print(f"  Chỉ dựa vào đoạn: «{tot_nhat}»")
print(f"  hãy trả lời: {hoi}")
