from sklearn.feature_extraction.text import TfidfVectorizer
from sklearn.linear_model import LogisticRegression
cau = ["hàng đẹp giao nhanh", "rất hài lòng sẽ mua lại", "chất lượng tốt giá rẻ",
       "đóng gói cẩn thận shop dễ thương", "sản phẩm tuyệt vời", "giao nhanh hàng tốt",
       "hàng lỗi không dùng được", "giao chậm quá thất vọng", "chất lượng kém phí tiền",
       "shop trả lời chậm hàng bể", "không giống hình rất tệ", "tệ không mua lại"]
nhan = ["khen"]*6 + ["chê"]*6
vec = TfidfVectorizer(ngram_range=(1, 2))      # tách từ và cặp từ
m = LogisticRegression().fit(vec.fit_transform(cau), nhan)
moi = ["hàng tốt giao nhanh lắm", "thất vọng hàng lỗi", "giá rẻ nhưng giao chậm"]
for c, d in zip(moi, m.predict(vec.transform(moi))):
    print(f"{c!r:28} -> {d}")
