/* Cấp AI Chuyên sâu — buổi 7–12. Code và kết quả lấy từ code-chuyen-sau.js (đã chạy thật). */
(function () {
var C = function (id, o) { return Object.assign({ k: "code" }, o, window.CS_CODE[id]); };
window.AIEDU_LEVEL.lessons.push(
{
 p: 2, t: "Nhận diện chữ số viết tay",
 g: "Huấn luyện mạng nơ-ron nhận diện chữ số trên bộ dữ liệu thật, đọc kết quả, phân tích lỗi bằng ma trận nhầm lẫn.",
 pts: [
  "Bộ dữ liệu <b>digits</b> có sẵn trong scikit-learn: 1.797 ảnh chữ số 8×8. Bộ nổi tiếng hơn là <b>MNIST</b> với 70.000 ảnh 28×28.",
  "Quy trình: <b>chuẩn hóa</b> dữ liệu (đưa về 0–1) → chia luyện/thi → huấn luyện → chấm → <b>xem lỗi</b>.",
  "<b>Ma trận nhầm lẫn</b> cho biết máy hay nhầm số nào thành số nào, ví dụ 3 với 8, 4 với 9.",
  "Độ chính xác cao trên bộ dữ liệu sạch chưa chắc đúng với chữ viết tay ngoài đời: luôn thử với dữ liệu thật."
 ],
 q: [
  ["Vì sao chia giá trị điểm ảnh cho 16 (X/16)?", ["Đưa dữ liệu về khoảng 0–1 để mạng học ổn định", "Để ảnh to hơn", "Để xóa ảnh lỗi"], 0, "Ảnh digits có giá trị 0–16; chuẩn hóa giúp huấn luyện tốt hơn."],
  ["Ma trận nhầm lẫn cho biết gì?", ["Máy hay nhầm lớp nào thành lớp nào", "Tốc độ huấn luyện", "Số lớp ẩn"], 0, "Hàng là đáp án thật, cột là dự đoán."],
  ["Mô hình đạt 97% trên tập thi. Kết luận nào đúng?", ["Tốt trên dữ liệu kiểu này, cần thử thêm với chữ viết ngoài đời", "Mô hình đúng 100% với mọi chữ viết", "Không cần kiểm tra nữa"], 0, "Dữ liệu thật thường khác dữ liệu luyện."]
 ],
 s: [
  { k: "cover", img: "cs07-1", alt: "Các chữ số viết tay bay vào mạng nơ-ron và hiện ra số được nhận diện", ep: "A Vietnamese female high school student about 17 in a white school shirt writing digits on a glowing tablet, handwritten numbers floating up into a transparent neural network sculpture above the desk and coming out as clean printed digits with small confidence bars, a young male teaching assistant about 23 watching, bright modern computer lab", sub: "Bài toán “Xin chào thế giới” của học sâu." },
  { k: "table", title: "Hai bộ dữ liệu chữ số", head: ["Bộ dữ liệu", "Số ảnh", "Kích thước", "Ghi chú"], rows: [["digits (scikit-learn)", "1.797", "8×8", "Có sẵn, không cần tải"], ["MNIST", "70.000", "28×28", "Kinh điển, dùng trong hầu hết giáo trình"]] },
  C("c07", { fit: "wide small", title: "Mạng 64 nơ-ron ẩn nhận diện chữ số", note: "Độ chính xác 97,3% trên 450 ảnh thi máy chưa từng thấy. 10 ảnh đầu đoán đúng cả 10.", n: "Chạy mất vài giây trên Colab. Nếu thấy cảnh báo ConvergenceWarning, tăng max_iter." }),
  { k: "steps", title: "Quy trình 5 bước", items: [["Nạp dữ liệu", "load_digits"], ["Chuẩn hóa", "Chia cho giá trị lớn nhất"], ["Chia", "75% luyện, 25% thi"], ["Huấn luyện", "MLPClassifier.fit"], ["Xem lỗi", "Ma trận nhầm lẫn, ảnh bị đoán sai"]] },
  { k: "concept", title: "Ma trận nhầm lẫn", big: "Bảng 10×10: hàng là số thật, cột là số máy đoán. Đường chéo là đoán đúng, ô ngoài đường chéo là nhầm.", ex: ["Lệnh", "from sklearn.metrics import confusion_matrix; print(confusion_matrix(yte, m.predict(Xte))). Tìm ô ngoài đường chéo lớn nhất để biết lỗi hay gặp."] },
  { k: "fact", text: "MNIST được tạo năm 1998 từ chữ viết tay của nhân viên Cục Điều tra Dân số Mỹ và học sinh trung học. Ngày nay các mô hình tốt nhất đạt độ chính xác trên 99,7% với bộ này, nên giới nghiên cứu coi nó là bài khởi động hơn là thách thức." },
  { k: "split", img: "cs07-2", alt: "Hai chữ số 4 và 9 viết vội trông giống nhau trên màn hình phân tích lỗi", ep: "Close-up of a large monitor showing a grid of misclassified handwritten digits with a sloppy 4 that looks like a 9 highlighted, a Vietnamese male university student about 21 with glasses leaning in with a puzzled smile, Robi holding a magnifying glass up to the screen, soft evening desk lamp light", title: "Học từ lỗi sai", html: "<p>In ra những ảnh bị đoán sai. Thường là chữ viết vội, nét đứt, nghiêng nhiều.</p><p class='big'>Lỗi của máy nhiều khi cũng là chữ mà <b>người</b> nhìn cũng phân vân.</p>" },
  { k: "try", q: "Muốn biết mô hình hay nhầm 3 với 8 không, bạn xem gì?", opts: ["Ma trận nhầm lẫn", "Độ chính xác tổng"], a: 0, why: "Độ chính xác tổng chỉ cho một con số; ma trận nhầm lẫn chỉ rõ nhầm cặp nào." },
  { k: "myth", items: [["97% là gần như không sai.", "Trên 1 triệu phiếu, 3% là 30.000 lỗi. Ứng dụng thật cần đo lỗi theo hậu quả."], ["Chỉ CNN mới nhận diện được chữ số.", "Với ảnh nhỏ 8×8, mạng MLP đơn giản đã đạt trên 97%. CNN cần cho ảnh lớn, phức tạp."]] },
  { k: "act", title: "Thực hành", items: ["Chạy code, ghi độ chính xác (Phiếu 7).", "In ma trận nhầm lẫn, tìm cặp số hay nhầm nhất.", "Đổi số nơ-ron ẩn: 16, 64, 256; so sánh độ chính xác và thời gian.", "Tìm 3 ảnh bị đoán sai, hiển thị bằng plt.imshow và nhận xét."] },
  { k: "recap", items: ["digits: 1.797 ảnh 8×8, có sẵn trong scikit-learn.", "Chuẩn hóa dữ liệu trước khi huấn luyện.", "Ma trận nhầm lẫn chỉ ra lỗi hay gặp.", "Luôn thử thêm với dữ liệu ngoài đời."] }
 ]
},
{
 p: 2, t: "Máy đọc chữ: phân loại văn bản",
 g: "Biến câu chữ thành con số bằng túi từ và TF-IDF, huấn luyện mô hình phân loại bình luận tiếng Việt, và thấy giới hạn của cách đếm từ.",
 pts: [
  "Máy không đọc chữ trực tiếp: phải biến văn bản thành <b>vectơ số</b>.",
  "<b>Túi từ</b> (bag of words): đếm mỗi từ xuất hiện bao nhiêu lần, bỏ qua thứ tự. <b>TF-IDF</b>: tăng điểm từ hiếm và quan trọng, giảm điểm từ quá phổ biến.",
  "Tiếng Việt có nhiều từ ghép (“giao hàng”, “chất lượng”): dùng <b>cặp từ</b> (bigram) hoặc công cụ tách từ giúp mô hình hiểu tốt hơn.",
  "Giới hạn: đếm từ không hiểu ngữ cảnh. “Giá rẻ <b>nhưng</b> giao chậm” vẫn dễ bị đoán là khen."
 ],
 q: [
  ["TF-IDF làm gì với từ xuất hiện ở hầu hết mọi câu?", ["Giảm điểm của nó", "Tăng điểm của nó", "Xóa cả câu"], 0, "Từ quá phổ biến ít giúp phân biệt các câu."],
  ["Vì sao dùng cặp từ (ngram 1–2) cho tiếng Việt?", ["Giữ được từ ghép như “giao nhanh”, “chất lượng”", "Để chạy nhanh hơn", "Để bỏ dấu tiếng Việt"], 0, "Nhiều nghĩa nằm ở cụm hai tiếng."],
  ["Mô hình đoán “giá rẻ nhưng giao chậm” là khen. Vì sao?", ["Đếm từ không hiểu chữ “nhưng” và ngữ cảnh", "Mô hình bị hỏng", "Câu quá dài"], 0, "Cần mô hình hiểu ngữ cảnh như Transformer."]
 ],
 s: [
  { k: "cover", img: "cs08-1", alt: "Bình luận khách hàng bay vào hai giỏ khen và chê", ep: "A Vietnamese female university student about 20 in a casual cardigan sorting glowing speech-bubble comments floating from a laptop into two baskets, one with a sunny smile icon and one with a rain cloud icon, a few tricky bubbles hovering undecided between them, Robi juggling words, bright co-working space with plants", sub: "Hàng nghìn bình luận mỗi ngày: máy giúp đọc và phân loại." },
  { k: "concept", title: "Túi từ", big: "Biến câu thành bảng đếm: mỗi cột là một từ, mỗi ô là số lần xuất hiện.", ex: ["Ví dụ", "“hàng tốt giao nhanh” → {hàng:1, tốt:1, giao:1, nhanh:1}. “giao nhanh hàng tốt” cho cùng kết quả: thứ tự bị bỏ qua."] },
  { k: "table", title: "TF-IDF trong một câu", head: ["Phần", "Ý nghĩa"], rows: [["TF (tần suất từ)", "Từ xuất hiện nhiều trong câu này thì quan trọng với câu này"], ["IDF (nghịch tần suất)", "Từ xuất hiện trong quá nhiều câu thì kém đặc trưng"], ["TF × IDF", "Từ vừa hay gặp trong câu, vừa hiếm trong kho → điểm cao"]] },
  C("c08", { fit: "wide small", title: "Phân loại bình luận tiếng Việt", note: "Hai câu đầu đoán đúng. Câu ba sai: có “giá rẻ” (từ khen) nhưng không hiểu “nhưng giao chậm”. Chỉ 12 câu luyện nên mô hình rất đơn giản.", n: "Thảo luận: thêm câu luyện có “nhưng” có giúp không? Đây là cầu nối sang buổi 9 về Transformer." }),
  { k: "steps", title: "Làm dự án phân loại văn bản thật", items: [["Thu thập", "Bình luận công khai, ẩn danh người viết"], ["Gắn nhãn", "Hai người gắn độc lập, so mức đồng thuận"], ["Biến thành số", "TF-IDF, cặp từ"], ["Huấn luyện, chấm", "Độ chính xác, F1 trên tập thi"], ["Xem lỗi", "Câu mỉa mai, câu có “nhưng”"]] },
  { k: "fact", text: "Tiếng Việt viết cách nhau theo âm tiết chứ không theo từ: “chất lượng” là một từ gồm hai âm tiết. Vì vậy xử lý tiếng Việt thường có bước tách từ; các công cụ như VnCoreNLP hay underthesea được dùng phổ biến cho việc này." },
  { k: "split", img: "cs08-2", alt: "Câu bình luận mỉa mai làm máy bối rối", ep: "A comedic scene: Robi reading a glowing sarcastic review bubble that shows a thumbs-up icon next to a broken parcel icon, Robi's face screen showing a confused swirl, a Vietnamese young man about 24 in a hoodie laughing at a laptop, warm cafe lighting", title: "Câu mỉa mai: thử thách khó", html: "<p class='big'>“Tuyệt vời, chờ 3 tuần mới nhận được hàng.”</p><p>Có từ “tuyệt vời” nhưng ý là chê. Đếm từ không bắt được; cần mô hình hiểu ngữ cảnh, và vẫn có thể sai.</p>" },
  { k: "try", q: "Muốn mô hình phân biệt “không tốt” với “tốt”, nên làm gì?", opts: ["Dùng cặp từ (bigram) để giữ “không tốt” thành một đặc trưng", "Xóa hết chữ “không”"], a: 0, why: "Với cặp từ, “không tốt” là một đặc trưng riêng, khác hẳn “tốt”." },
  { k: "myth", items: [["Nhiều câu luyện là đủ, không cần xem lỗi.", "Xem câu bị đoán sai giúp phát hiện nhãn sai, câu mỉa mai, câu lẫn khen chê."], ["Mô hình tiếng Anh dùng tốt luôn cho tiếng Việt.", "Cần dữ liệu và cách tách từ phù hợp tiếng Việt."]] },
  { k: "act", title: "Thực hành", items: ["Chạy code, thêm 6 câu luyện có chữ “nhưng” (Phiếu 8).", "Thử lại câu “giá rẻ nhưng giao chậm”: kết quả có đổi không?", "Bỏ ngram_range=(1, 2), so sánh kết quả.", "Viết 3 câu mỉa mai để “bẫy” mô hình."] },
  { k: "recap", items: ["Văn bản phải biến thành vectơ số.", "Túi từ đếm từ; TF-IDF làm nổi từ đặc trưng.", "Cặp từ giữ từ ghép và cụm phủ định.", "Đếm từ không hiểu ngữ cảnh: cần mô hình mạnh hơn."] }
 ]
},
{
 p: 2, t: "Máy hiểu nghĩa từ: embedding và Transformer",
 g: "Hiểu cách biểu diễn nghĩa của từ bằng vectơ (embedding), đo độ gần nghĩa, và trực giác về cơ chế “chú ý” của Transformer.",
 pts: [
  "<b>Embedding</b>: mỗi từ là một vectơ số. Từ gần nghĩa có vectơ <b>gần nhau</b>, đo bằng <b>độ tương đồng cosin</b>.",
  "Phép toán nghĩa nổi tiếng: <b>vua − đàn ông + phụ nữ ≈ hoàng hậu</b> (Word2Vec, 2013).",
  "<b>Mạng hồi quy</b> (RNN) đọc lần lượt từng từ nên khó nhớ câu dài. <b>Transformer</b> nhìn cả câu một lúc.",
  "<b>Cơ chế chú ý</b> (attention): khi hiểu một từ, mô hình tính xem nên “chú ý” bao nhiêu vào từng từ khác trong câu."
 ],
 q: [
  ["Độ tương đồng cosin bằng 0 nghĩa là?", ["Hai vectơ không liên quan (vuông góc)", "Hai từ giống hệt nhau", "Từ bị lỗi"], 0, "1 là cùng hướng, 0 là không liên quan."],
  ["Ưu điểm chính của Transformer so với RNN?", ["Nhìn toàn bộ câu cùng lúc, xử lý song song", "Không cần dữ liệu", "Chỉ làm được ảnh"], 0, "Nhờ đó học nhanh hơn và hiểu ngữ cảnh xa tốt hơn."],
  ["Trọng số chú ý [0,63; 0,14; 0,23] cho biết?", ["Từ thứ nhất được chú ý nhiều nhất", "Câu có 63 từ", "Mô hình sai 63%"], 0, "Softmax biến điểm thành tỉ lệ cộng lại bằng 1."]
 ],
 s: [
  { k: "cover", img: "cs09-1", alt: "Các từ ngữ trôi trong không gian như những ngôi sao, từ gần nghĩa nằm cạnh nhau", ep: "A Vietnamese male university student about 21 floating calmly in a dreamy space filled with glowing word-stars grouped into clusters (royal crowns, fruits, animals) connected by faint lines, he reaches toward a cluster of crowns, Robi floating beside with a tiny telescope, deep navy and gold cosmic palette", sub: "Nghĩa của từ có thể đo bằng khoảng cách." },
  { k: "concept", title: "Embedding", big: "Mỗi từ là một điểm trong không gian nhiều chiều. Gần nhau = gần nghĩa.", ex: ["Thực tế", "Mô hình thật dùng vectơ hàng trăm đến hàng nghìn chiều, học từ hàng tỷ câu. Ví dụ dưới chỉ 4 chiều để dễ nhìn."] },
  C("c09", { fit: "wide small", title: "Vectơ từ, phép toán nghĩa và trọng số chú ý", note: "Mỗi chiều tự đặt tên cho dễ hiểu (hoàng gia, nam, nữ, trái cây). Trong mô hình thật, các chiều do máy học, không có tên.", n: "softmax: e^điểm chia tổng. Điểm 2,0 → 0,63. Cho học viên đổi điểm thành [1, 1, 1] để thấy chia đều 0,33." }),
  { k: "compare", title: "RNN và Transformer", a: ["RNN", "Đọc từng từ theo thứ tự, mang theo “trí nhớ”. Câu dài thì quên đầu câu, và khó chạy song song."], b: ["Transformer", "Nhìn cả câu một lúc, mỗi từ chú ý tới mọi từ khác. Chạy song song trên GPU, là nền của các mô hình ngôn ngữ lớn."] },
  { k: "concept", title: "Chú ý trong một câu", big: "“Con mèo không ăn cá vì <b>nó</b> no rồi.” Để hiểu “nó”, mô hình chú ý nhiều vào “con mèo”.", ex: ["Đổi câu", "“Con mèo không ăn cá vì <b>nó</b> ươn rồi.” Giờ “nó” phải chú ý vào “cá”. Cùng một từ, ngữ cảnh khác thì chú ý khác."] },
  { k: "timeline", title: "Từ Word2Vec đến chatbot", items: [["2013", "Word2Vec: vectơ từ và phép toán nghĩa"], ["2017", "Transformer: “Attention Is All You Need”"], ["2018", "BERT hiểu ngữ cảnh hai chiều"], ["2020", "GPT-3 với 175 tỷ tham số"], ["2022", "Chatbot dùng mô hình ngôn ngữ lớn phổ biến rộng rãi"]] },
  { k: "split", img: "cs09-2", alt: "Các từ trong câu nối với nhau bằng sợi sáng dày mỏng khác nhau", ep: "A Vietnamese female AI engineer about 26 in a smart blouse standing before a huge transparent display where a Vietnamese sentence is shown as word blocks connected by glowing threads of different thickness, the thickest thread linking a pronoun block to a cat icon block, a male colleague about 30 pointing at it, bright modern research lab", title: "Nhiều “đầu” chú ý", html: "<p>Transformer có nhiều đầu chú ý chạy song song: đầu này theo dõi ngữ pháp, đầu kia theo dõi ai làm gì.</p><p class='big'>Xếp hàng chục lớp như vậy là ra một mô hình ngôn ngữ lớn.</p>" },
  { k: "try", q: "Hai vectơ có độ tương đồng cosin 0,95. Hai từ đó nhiều khả năng?", opts: ["Rất gần nghĩa", "Hoàn toàn trái nghĩa"], a: 0, why: "Càng gần 1 càng cùng hướng, càng gần nghĩa trong không gian đã học." },
  { k: "myth", items: [["Embedding hiểu nghĩa như con người.", "Nó học từ cách từ đi cùng nhau trong văn bản, nên học luôn cả định kiến có trong dữ liệu."], ["Transformer chỉ dùng cho văn bản.", "Cũng dùng cho ảnh, âm thanh, protein, mã nguồn."]] },
  { k: "act", title: "Thực hành", items: ["Chạy code, thêm từ “hoàng tử”, “công chúa” với vectơ tự đặt (Phiếu 9).", "Kiểm tra: hoàng tử − đàn ông + phụ nữ ≈ ?", "Đổi điểm chú ý, quan sát softmax thay đổi.", "Viết 2 câu có “nó” chỉ hai vật khác nhau, giải thích chú ý."] },
  { k: "recap", items: ["Embedding: từ thành vectơ, gần nghĩa thì gần nhau.", "Đo độ gần bằng cosin.", "Transformer nhìn cả câu, dùng cơ chế chú ý.", "Chú ý thay đổi theo ngữ cảnh."] }
 ]
},
{
 p: 2, t: "Mô hình ngôn ngữ lớn và RAG",
 g: "Hiểu mô hình ngôn ngữ lớn được huấn luyện thế nào, dạy mô hình bằng vài ví dụ trong prompt, và xây ý tưởng RAG: cho AI tra tài liệu riêng trước khi trả lời.",
 pts: [
  "Mô hình ngôn ngữ lớn qua 2 giai đoạn: <b>tiền huấn luyện</b> (đoán từ tiếp theo trên lượng văn bản khổng lồ) và <b>tinh chỉnh</b> (học làm theo hướng dẫn, trả lời an toàn).",
  "<b>Học trong ngữ cảnh</b>: đưa vài ví dụ mẫu vào prompt (few-shot), mô hình làm theo mà không cần huấn luyện lại.",
  "<b>RAG</b> (sinh có truy xuất): tìm đoạn tài liệu liên quan nhất, đưa vào prompt, yêu cầu mô hình chỉ trả lời dựa trên đoạn đó. Giảm bịa, cập nhật được kiến thức mới.",
  "Giới hạn: vẫn có thể bịa, giới hạn độ dài ngữ cảnh, tốn chi phí tính toán, và không tự biết sự kiện sau thời điểm huấn luyện."
 ],
 q: [
  ["Tiền huấn luyện mô hình ngôn ngữ lớn chủ yếu là?", ["Đoán từ tiếp theo trên lượng văn bản khổng lồ", "Chơi cờ", "Gắn nhãn ảnh"], 0, "Mục tiêu đơn giản nhưng trên dữ liệu cực lớn."],
  ["RAG giúp gì?", ["Trả lời dựa trên tài liệu tìm được, giảm bịa", "Làm mô hình nhỏ lại", "Tăng tốc độ gõ phím"], 0, "Truy xuất trước, sinh sau."],
  ["Few-shot là?", ["Đưa vài ví dụ mẫu trong prompt để mô hình làm theo", "Huấn luyện lại toàn bộ mô hình", "Chụp vài tấm ảnh"], 0, "Học trong ngữ cảnh, không đổi trọng số."]
 ],
 s: [
  { k: "cover", img: "cs10-1", alt: "Thư viện khổng lồ với Rô-bi tìm đúng trang sách trước khi trả lời", ep: "A vast bright futuristic library with endless shelves, Robi flying with a glowing search beam that picks one exact page out of a book and carries it to a Vietnamese female office worker about 28 waiting at a reading desk with a laptop, a male university student about 21 watching, warm daylight through glass ceiling", sub: "Mô hình biết rất nhiều, nhưng không biết tài liệu riêng của bạn." },
  { k: "steps", title: "Một mô hình ngôn ngữ lớn ra đời", items: [["Thu thập", "Văn bản rất lớn từ sách, web, mã nguồn"], ["Tiền huấn luyện", "Đoán từ tiếp theo, hàng nghìn GPU nhiều tuần"], ["Tinh chỉnh", "Học làm theo hướng dẫn, trả lời hữu ích"], ["Căn chỉnh an toàn", "Người đánh giá câu trả lời, mô hình học từ đó"]] },
  { k: "concept", title: "Học trong ngữ cảnh (few-shot)", big: "Đưa vài ví dụ vào prompt, mô hình bắt chước mẫu.", ex: ["Prompt", "“Phân loại: ‘giao nhanh’ → khen; ‘hàng lỗi’ → chê; ‘đóng gói đẹp’ → khen. Giờ phân loại: ‘chờ cả tuần’ → ?” Không cần huấn luyện lại."] },
  C("c10", { fit: "wide small", title: "RAG tí hon: tìm đoạn đúng rồi mới hỏi", note: "Bước truy xuất dùng TF-IDF như buổi 8. Hệ thống thật dùng embedding và cơ sở dữ liệu vectơ, nhưng ý tưởng giống hệt.", n: "Dữ liệu là quy định giả định. Thử câu hỏi “Mấy giờ nghỉ trưa?” và “Bao lâu đổi mật khẩu?”." }),
  { k: "cards", title: "RAG gồm 3 bước", items: [["Truy xuất", "Tìm đoạn tài liệu gần câu hỏi nhất"], ["Ghép prompt", "Đưa đoạn tìm được vào cùng câu hỏi"], ["Sinh câu trả lời", "Mô hình trả lời, chỉ dựa trên đoạn đó, kèm trích dẫn"]] },
  { k: "fact", text: "Thuật ngữ RAG (Retrieval-Augmented Generation) xuất hiện trong bài báo năm 2020 của nhóm nghiên cứu Facebook AI. Ngày nay hầu hết trợ lý AI “hỏi đáp trên tài liệu của bạn”, như NotebookLM, đều dựa trên ý tưởng này." },
  { k: "split", img: "cs10-2", alt: "Cửa sổ ngữ cảnh như chiếc bàn có hạn, tài liệu xếp vừa đủ", ep: "A Vietnamese male software engineer about 27 in a polo shirt arranging glowing document cards onto a long glass desk that has a clearly marked limited edge, extra cards hovering outside the edge waiting, Robi sorting the most relevant cards to the front, bright modern startup office with large windows", title: "Cửa sổ ngữ cảnh", html: "<p>Mô hình chỉ đọc được một lượng chữ giới hạn mỗi lần (cửa sổ ngữ cảnh).</p><p class='big'>RAG chọn <b>đoạn liên quan nhất</b> thay vì nhét cả kho tài liệu.</p>" },
  { k: "try", q: "Công ty muốn chatbot trả lời theo quy định nội bộ mới ban hành tuần trước. Cách nào hợp lý?", opts: ["RAG: cho chatbot tra quy định mới trước khi trả lời", "Hy vọng mô hình đã tự biết"], a: 0, why: "Mô hình không biết tài liệu nội bộ hay sự kiện sau khi huấn luyện; RAG đưa thông tin đó vào đúng lúc." },
  { k: "myth", items: [["Có RAG thì mô hình không bao giờ bịa.", "Giảm bịa chứ không hết. Vẫn cần trích dẫn nguồn và kiểm tra."], ["Muốn mô hình biết tài liệu mới phải huấn luyện lại.", "Thường RAG rẻ và nhanh hơn nhiều so với huấn luyện lại."]] },
  { k: "act", title: "Thực hành", items: ["Chạy code RAG tí hon, thêm 4 đoạn quy định giả định (Phiếu 10).", "Thử 5 câu hỏi, ghi đoạn được chọn có đúng không.", "Dán prompt tạo ra vào một chatbot miễn phí, so sánh với hỏi trực tiếp.", "Thử NotebookLM với một tài liệu công khai."], link: ["Mở NotebookLM", "https://notebooklm.google.com"] },
  { k: "recap", items: ["Tiền huấn luyện: đoán từ tiếp theo trên dữ liệu khổng lồ.", "Few-shot: dạy bằng ví dụ trong prompt.", "RAG: truy xuất → ghép prompt → sinh trả lời.", "Vẫn phải kiểm tra, trích nguồn."] }
 ]
},
{
 p: 3, t: "Học tăng cường và thuật toán di truyền",
 g: "Hiểu học tăng cường qua Q-learning trên bài toán robot tìm kho báu, và thuật toán di truyền qua ví dụ tiến hóa chuỗi chữ.",
 pts: [
  "<b>Học tăng cường</b>: tác tử (agent) ở một <b>trạng thái</b>, chọn <b>hành động</b>, nhận <b>phần thưởng</b>, học cách tối đa tổng thưởng về lâu dài.",
  "<b>Q-learning</b> lưu bảng Q: điểm kỳ vọng của mỗi hành động ở mỗi trạng thái, cập nhật dần sau mỗi bước.",
  "Cân bằng <b>khám phá</b> (thử ngẫu nhiên) và <b>khai thác</b> (chọn cách tốt nhất đã biết).",
  "<b>Thuật toán di truyền</b>: tạo quần thể lời giải, giữ lời giải tốt (chọn lọc), lai ghép và đột biến qua nhiều thế hệ."
 ],
 q: [
  ["Bốn thành phần cốt lõi của học tăng cường?", ["Trạng thái, hành động, phần thưởng, tác tử", "Ảnh, nhãn, lớp, mạng", "Từ, câu, đoạn, bài"], 0, "Tác tử hành động trong môi trường để nhận thưởng."],
  ["Vì sao cần thỉnh thoảng hành động ngẫu nhiên?", ["Để khám phá cách mới có thể tốt hơn", "Để máy chạy chậm lại", "Để tiết kiệm điện"], 0, "Chỉ khai thác thì dễ kẹt ở cách chưa tối ưu."],
  ["Đột biến trong thuật toán di truyền có tác dụng gì?", ["Tạo biến thể mới, tránh quần thể giống hệt nhau", "Xóa lời giải tốt", "Dừng thuật toán"], 0, "Giữ sự đa dạng để tìm được lời giải tốt hơn."]
 ],
 s: [
  { k: "cover", img: "cs11-1", alt: "Rô-bi đi trong hành lang ô vuông tìm rương kho báu", ep: "Isometric miniature diorama of a glowing corridor of six square tiles with Robi on the first tile and a sparkling treasure chest on the last, faint arrow trails showing earlier wrong turns fading out, a Vietnamese male high school student about 17 in a white school shirt and a female university student about 20 watching from above like game designers with tablets, bright pastel lighting", sub: "Không ai đưa đáp án. Máy học từ phần thưởng." },
  { k: "cards", title: "Bốn khái niệm cốt lõi", items: [["Tác tử", "Kẻ ra quyết định: robot, chương trình chơi cờ"], ["Trạng thái", "Tác tử đang ở đâu, tình hình ra sao"], ["Hành động", "Đi trái, đi phải, đặt quân cờ"], ["Phần thưởng", "+10 khi tới đích, −1 mỗi bước đi"]] },
  C("c11", { fit: "wide small", title: "Q-learning: robot tìm kho báu", note: "Sau 200 lượt thử, robot học được: ở mọi ô đều đi sang phải. Không ai lập trình “đi phải”, nó tự tìm ra nhờ phần thưởng.", n: "Công thức cập nhật: Q mới = Q cũ + 0,5 × (thưởng + 0,9 × Q tốt nhất ở ô kế − Q cũ). 0,3 là xác suất khám phá." }),
  { k: "concept", title: "Khám phá hay khai thác?", big: "Đi quán cơm quen (khai thác) hay thử quán mới (khám phá)?", ex: ["Trong code", "random.random() < 0.3: 30% thời gian robot thử ngẫu nhiên, 70% chọn hành động có điểm Q cao nhất."] },
  { k: "fact", text: "Năm 2016, AlphaGo của DeepMind thắng kỳ thủ cờ vây Lee Sedol 4–1, kết hợp học có giám sát từ ván cờ của người với học tăng cường khi tự chơi. Năm 2017, AlphaZero chỉ tự chơi với chính nó, không cần ván cờ của người, mà vẫn vượt các phiên bản trước." },
  C("c11b", { fit: "wide small", title: "Thuật toán di truyền: tiến hóa ra câu chào", note: "Bắt đầu từ 100 chuỗi ký tự ngẫu nhiên. Mỗi thế hệ giữ 20 chuỗi tốt nhất, lai ghép và đột biến. Sau 55 thế hệ ra đúng “XIN CHAO AI”.", n: "Ví dụ để hiểu cơ chế; trong thực tế ta không biết trước đáp án mà chỉ có hàm chấm điểm." }),
  { k: "split", img: "cs11-2", alt: "Ăng-ten vệ tinh hình dạng lạ được thiết kế bằng thuật toán tiến hóa", ep: "A Vietnamese female aerospace engineering student about 23 in a lab coat holding a small strangely twisted metal antenna up to the light in a bright space-tech lab, a screen behind her showing generations of antenna shapes evolving from random to refined, a small satellite model on the desk, Robi peeking curiously", title: "Tiến hóa ngoài đời thật", html: "<p>NASA từng dùng thuật toán tiến hóa để thiết kế ăng-ten cho các vệ tinh nhỏ của sứ mệnh ST5 (phóng năm 2006). Hình dạng nhìn rất lạ nhưng đạt yêu cầu kỹ thuật.</p><p class='big'>Hợp khi có cách <b>chấm điểm</b> lời giải nhưng khó tự thiết kế.</p>" },
  { k: "try", q: "Đặt phần thưởng −1 cho mỗi bước đi có tác dụng gì?", opts: ["Khuyến khích robot tìm đường ngắn nhất", "Làm robot đứng yên"], a: 0, why: "Đi càng nhiều bước càng mất điểm, nên đường ngắn có tổng thưởng cao nhất." },
  { k: "myth", items: [["Học tăng cường dùng được cho mọi bài toán.", "Cần môi trường để thử rất nhiều lần. Thử sai ngoài đời thật (xe tự lái, y tế) rất tốn kém và nguy hiểm, nên thường dùng mô phỏng."], ["Phần thưởng đặt sao cũng được.", "Đặt thưởng sai, tác tử sẽ “lách luật” để ăn điểm thay vì làm đúng việc."]] },
  { k: "act", title: "Thực hành", items: ["Chạy Q-learning, in bảng Q sau huấn luyện (Phiếu 11).", "Đổi thưởng mỗi bước thành 0: robot còn tìm đường ngắn không?", "Chạy thuật toán di truyền với câu khác, đổi tỉ lệ đột biến 0,1 và 0,9.", "Đọc thêm: bài Học tăng cường trong AI for Beginners (CartPole)."] },
  { k: "recap", items: ["Học tăng cường: trạng thái, hành động, phần thưởng.", "Q-learning cập nhật bảng điểm từng bước.", "Cân bằng khám phá và khai thác.", "Thuật toán di truyền: chọn lọc, lai ghép, đột biến."] }
 ]
},
{
 p: 3, t: "Tác tử AI, đa phương thức và AI có trách nhiệm",
 g: "Hiểu tác tử AI dùng công cụ để hoàn thành chuỗi việc, AI đa phương thức kết hợp ảnh và chữ, và các nguyên tắc AI có trách nhiệm khi tự làm dự án.",
 pts: [
  "<b>Tác tử AI</b> (agent): vòng lặp <b>quan sát → suy nghĩ → hành động bằng công cụ → kiểm tra</b>, lặp đến khi xong việc. Nhiều tác tử phối hợp gọi là <b>hệ đa tác tử</b>.",
  "Tác tử cần <b>giới hạn quyền</b> và <b>điểm dừng cho con người duyệt</b> với việc quan trọng (chi tiền, gửi thư, xóa dữ liệu).",
  "<b>AI đa phương thức</b> xử lý nhiều loại dữ liệu cùng lúc: ảnh, chữ, âm thanh, video. Ví dụ: hỏi đáp về một bức ảnh, đọc bảng biểu.",
  "Sáu nguyên tắc AI có trách nhiệm: <b>công bằng, tin cậy và an toàn, riêng tư và bảo mật, bao trùm, minh bạch, có người chịu trách nhiệm</b>."
 ],
 q: [
  ["Vòng lặp của tác tử AI?", ["Quan sát → suy nghĩ → hành động → kiểm tra", "Chụp ảnh → xóa ảnh", "Học thuộc → quên"], 0, "Lặp lại đến khi xong mục tiêu."],
  ["Vì sao tác tử cần điểm dừng cho con người duyệt?", ["Để ngăn hành động quan trọng sai mà không ai biết", "Để máy được nghỉ", "Để tốn thêm thời gian"], 0, "Việc chi tiền, gửi thư, xóa dữ liệu cần người chịu trách nhiệm."],
  ["AI đa phương thức là?", ["AI xử lý nhiều loại dữ liệu như ảnh và chữ cùng lúc", "AI chạy trên nhiều máy", "AI nói nhiều ngôn ngữ"], 0, "Kết hợp nhiều dạng dữ liệu."]
 ],
 s: [
  { k: "cover", img: "cs12-1", alt: "Nhóm tác tử AI phối hợp như một đội, con người giữ nút duyệt", ep: "Wide shot of a bright modern operations room where several small glowing assistant robots in different colors pass tasks to each other along a light conveyor (search, calculate, write), while a Vietnamese female project lead about 29 in a smart blazer holds a large approve button at the end, a male engineer about 25 watching dashboards, Robi as team captain", sub: "AI không chỉ trả lời. AI bắt đầu tự làm việc." },
  { k: "steps", title: "Vòng lặp của một tác tử AI", items: [["Quan sát", "Đọc yêu cầu, dữ liệu, kết quả trước"], ["Suy nghĩ", "Lập kế hoạch, chọn công cụ"], ["Hành động", "Gọi công cụ: tìm kiếm, tính toán, chạy code"], ["Kiểm tra", "Đúng chưa? Có vượt quyền không?"], ["Lặp hoặc dừng", "Xong thì báo cáo, cần thì hỏi người"]] },
  C("c12", { fit: "wide small", title: "Tác tử tí hon có điểm dừng an toàn", note: "Tác tử tự chọn công cụ cộng, tính ra 1.050, thấy vượt hạn mức 1.000 nên dừng lại chờ người duyệt thay vì tự xử lý.", n: "Tác tử thật dùng mô hình ngôn ngữ lớn ở bước “suy nghĩ”; ví dụ này thay bằng luật để thấy rõ cấu trúc vòng lặp và điểm dừng." }),
  { k: "cards", title: "Hệ đa tác tử", items: [["Tác tử tìm kiếm", "Thu thập thông tin"], ["Tác tử phân tích", "Tính toán, so sánh"], ["Tác tử viết", "Soạn báo cáo"], ["Tác tử kiểm tra", "Soát lỗi, kiểm nguồn"], ["Con người", "Đặt mục tiêu, duyệt kết quả cuối"]] },
  { k: "fact", text: "Năm 2021, OpenAI giới thiệu CLIP, mô hình học từ khoảng 400 triệu cặp ảnh và chú thích lấy trên internet. CLIP đặt ảnh và chữ vào cùng một không gian vectơ, mở đường cho tìm ảnh bằng câu mô tả và cho nhiều mô hình tạo ảnh sau này." },
  { k: "split", img: "cs12-2", alt: "Ảnh chụp bảng số liệu và câu hỏi bằng chữ cùng đi vào một AI", ep: "Close-up of a Vietnamese female university student about 21 holding up a smartphone that photographs a handwritten chart on a whiteboard, the photo and a typed question floating together into a glowing AI core that answers with a short highlighted bubble, a classmate about 20 beside her, bright seminar room", title: "AI đa phương thức", html: "<p>Chụp ảnh biểu đồ rồi hỏi “xu hướng là gì?”, đưa ảnh hóa đơn rồi hỏi “tổng bao nhiêu?”.</p><p class='big'>Tiện, nhưng vẫn có thể đọc sai số. Với số liệu quan trọng, luôn đối chiếu.</p>" },
  { k: "table", title: "Sáu nguyên tắc AI có trách nhiệm", head: ["Nguyên tắc", "Câu hỏi tự kiểm"], rows: [["Công bằng", "Mô hình có bất lợi cho nhóm người nào không?"], ["Tin cậy và an toàn", "Khi sai thì hậu quả gì, có điểm dừng không?"], ["Riêng tư và bảo mật", "Dữ liệu có được phép dùng, đã ẩn danh chưa?"], ["Bao trùm", "Người khuyết tật, người lớn tuổi dùng được không?"], ["Minh bạch", "Người dùng có biết đang dùng AI, vì sao ra kết quả?"], ["Trách nhiệm", "Ai chịu trách nhiệm khi AI sai?"]], note: "Sáu nguyên tắc theo khung AI có trách nhiệm của Microsoft, cũng là bài 24 của khóa AI for Beginners." },
  { k: "timeline", title: "Khung pháp lý về AI", items: [["01/8/2024", "Đạo luật AI của Liên minh châu Âu có hiệu lực, áp dụng dần theo mức rủi ro"], ["10/12/2025", "Quốc hội Việt Nam thông qua Luật Trí tuệ nhân tạo (134/2025/QH15)"], ["01/3/2026", "Luật Trí tuệ nhân tạo của Việt Nam có hiệu lực"]], n: "Đây là giáo trình phổ cập, không phải tư vấn pháp lý; tra văn bản gốc khi cần." },
  { k: "try", q: "Tác tử AI được giao “dọn hộp thư”. Quyền nào nên cho?", opts: ["Gắn nhãn, lưu trữ; xóa vĩnh viễn thì phải hỏi người", "Toàn quyền xóa và gửi thư thay bạn"], a: 0, why: "Nguyên tắc quyền tối thiểu: chỉ cho quyền cần thiết, việc không đảo ngược được thì cần người duyệt." },
  { k: "act", title: "Dự án cuối khóa", items: ["Chọn 1 dự án nhỏ dùng một kỹ thuật đã học: luật, MLP, TF-IDF, RAG, Q-learning (Phiếu 12).", "Viết bản thiết kế 6 phần trong Phòng tập thiết kế dự án AI.", "Làm notebook Colab chạy được, có tập thi riêng và ma trận nhầm lẫn hoặc chỉ số phù hợp.", "Trả lời 6 câu hỏi AI có trách nhiệm, trình bày 5 phút."], link: ["Mở phòng tập", "./#phong-tap-prompt"] },
  { k: "recap", items: ["Tác tử AI: quan sát, suy nghĩ, hành động, kiểm tra.", "Quyền tối thiểu và điểm dừng cho con người.", "AI đa phương thức kết hợp ảnh, chữ, âm thanh.", "Sáu nguyên tắc AI có trách nhiệm."], title: "Cả khóa chuyên sâu, bạn đã học" }
 ]
}
);
})();
