/* Cấp AI Chuyên sâu: 12 buổi × 120 phút. Buổi 1–6 (file này), buổi 7–12 (lessons-chuyen-sau-2.js).
   Code và kết quả lấy từ assets/js/code-chuyen-sau.js (tự sinh bằng tools/build_code_chuyen_sau.py, đã chạy thật).
   Một phần ý tưởng tham khảo khóa "AI for Beginners" của Microsoft (giấy phép MIT), đã biên soạn lại bằng tiếng Việt. */
(function () {
var C = function (id, o) { return Object.assign({ k: "code" }, o, window.CS_CODE[id]); };
window.AIEDU_LEVEL = {
key: "plt-aiedu-chuyen-sau-v1",
level: "AI Chuyên sâu",
age: "Từ 16 tuổi, biết Python cơ bản",
factLabel: "Bạn có biết?",
recapLabel: "Ghi nhớ hôm nay",
parts: {
  1: { cls: "p1", name: "Phần 1 · Từ luật đến mạng nơ-ron" },
  2: { cls: "p2", name: "Phần 2 · Máy nhìn và máy đọc" },
  3: { cls: "p3", name: "Phần 3 · Học tăng cường, tác tử và trách nhiệm" }
},
gym: {
  tag: "Buổi 5 · Thiết kế dự án học máy",
  title: "Phòng tập thiết kế dự án AI",
  intro: "Mô tả dự án AI bạn định làm. Máy chấm theo 6 phần của một bản thiết kế dự án học máy. Bài chấm chạy ngay trên máy, không gửi đi đâu.",
  unit: "phần",
  checks: [
    ["Bài toán", "Phân loại, dự đoán, nhận diện hay gom nhóm?", "(phân loại|dự đoán|dự báo|nhận diện|gom nhóm|phân cụm|gợi ý|khuyến nghị|hồi quy|phát hiện)", "Thêm: “Bài toán: phân loại bình luận thành khen hoặc chê.”"],
    ["Dữ liệu", "Lấy ở đâu, bao nhiêu mẫu", "(dữ liệu|bộ dữ liệu|\\d+\\s*(ảnh|mẫu|dòng|câu|bản ghi)|thu thập|csv|kaggle)", "Thêm: “Dữ liệu: 2.000 bình luận tự thu thập, đã xin phép.”"],
    ["Nhãn", "Máy cần đoán ra cái gì", "(nhãn|đầu ra|đáp án|biến mục tiêu|kết quả mong muốn|lớp)", "Thêm: “Nhãn: khen / chê, do 2 người gắn độc lập.”"],
    ["Mô hình", "Dùng kỹ thuật nào", "(mô hình|mạng nơ-ron|mlp|cnn|transformer|tf-idf|cây quyết định|hồi quy logistic|knn|q-learning|luật)", "Thêm: “Mô hình: TF-IDF + hồi quy logistic, sau đó thử MLP.”"],
    ["Đánh giá", "Đo thế nào là tốt", "(độ chính xác|accuracy|f1|sai số|tập kiểm tra|tập thi|test|đánh giá|kiểm định chéo)", "Thêm: “Đánh giá: độ chính xác trên 20% dữ liệu để riêng làm tập thi.”"],
    ["Rủi ro", "Thiên lệch, riêng tư, sai sót", "(thiên lệch|riêng tư|công bằng|rủi ro|ẩn danh|đồng ý|giải thích|sai sót)", "Thêm: “Rủi ro: dữ liệu lệch về một vùng miền; ẩn danh tên người viết.”"]
  ],
  samples: [
    "Làm AI đoán bình luận.",
    "Bài toán: phân loại bình luận sản phẩm tiếng Việt thành khen hoặc chê. Dữ liệu: 2.000 bình luận công khai tự thu thập. Nhãn: khen / chê do 2 người gắn độc lập. Mô hình: TF-IDF + hồi quy logistic, sau đó thử MLP. Đánh giá: độ chính xác và F1 trên tập thi 20%. Rủi ro: dữ liệu lệch về một loại sản phẩm, ẩn danh tên người viết.",
    "Nhận diện khuôn mặt bạn bè trong lớp từ ảnh Facebook.",
    "Dự báo số khách đến thư viện trường mỗi ngày từ dữ liệu 2 năm."
  ]
},
games: [
  { tag: "Buổi 1", title: "Kỹ thuật nào hợp nhất?",
    choices: [["r", "Luật viết tay", "l-r"], ["y", "Học có giám sát", "l-y"], ["g", "Học tăng cường", "l-g"]],
    items: [
      ["Tính thuế thu nhập theo biểu thuế đã ban hành", "r", "Quy tắc rõ ràng, có sẵn: viết luật là đủ, không cần học."],
      ["Nhận diện chữ số viết tay từ 70.000 ảnh đã ghi đúng số", "y", "Có rất nhiều ví dụ kèm đáp án: học có giám sát."],
      ["Robot tự tập đi, đi xa được cộng điểm, ngã bị trừ điểm", "g", "Học qua thử – sai và phần thưởng: học tăng cường."],
      ["Phân loại bình luận khen/chê, đã có 5.000 bình luận gắn nhãn", "y", "Dữ liệu có nhãn: học có giám sát."],
      ["Kiểm tra mật khẩu đủ 8 ký tự, có chữ hoa và số", "r", "Điều kiện cố định: luật đơn giản là đúng nhất."],
      ["AI tự chơi cờ hàng triệu ván với chính nó để mạnh lên", "g", "Tự chơi, thắng thưởng thua phạt: học tăng cường."],
      ["Dự đoán giá nhà từ diện tích, vị trí, có giá các căn đã bán", "y", "Có đáp án mẫu: học có giám sát (hồi quy)."],
      ["Điều phối đèn giao thông để giảm thời gian chờ, thử nhiều cách và đo kết quả", "g", "Hành động – quan sát kết quả – điều chỉnh: học tăng cường."]
    ] },
  { tag: "Buổi 5", title: "Mô hình có đang học vẹt?",
    choices: [["g", "Ổn", "l-g"], ["y", "Học chưa tới", "l-y"], ["r", "Học vẹt", "l-r"]],
    items: [
      ["Điểm luyện 0,99 · điểm thi 0,62", "r", "Luyện gần tuyệt đối mà thi kém hẳn: quá khớp (học vẹt)."],
      ["Điểm luyện 0,61 · điểm thi 0,59", "y", "Cả hai đều thấp: mô hình quá đơn giản hoặc thiếu đặc trưng (thiếu khớp)."],
      ["Điểm luyện 0,92 · điểm thi 0,90", "g", "Hai điểm gần nhau và cao: mô hình tổng quát tốt."],
      ["Điểm luyện 1,00 · điểm thi 0,78 (40 mẫu)", "r", "Ít dữ liệu, mô hình lớn: học thuộc lòng. Thêm dữ liệu hoặc thêm phạt."],
      ["Điểm luyện 0,52 · điểm thi 0,50 (bài toán 2 lớp)", "y", "Ngang đoán mò: mô hình chưa học được gì."],
      ["Điểm luyện 0,88 · điểm thi 0,86 sau khi thêm phạt", "g", "Hy sinh chút điểm luyện để thi tốt hơn: dấu hiệu tốt."]
    ] }
],
lessons: [
{
 p: 1, t: "Bản đồ AI: từ luật đến học máy",
 g: "Hiểu hai trường phái AI (dựa trên luật và học từ dữ liệu), các mốc lịch sử chính, và vị trí của học sâu, mô hình ngôn ngữ lớn trong bức tranh chung.",
 pts: [
  "<b>AI dựa trên luật</b> (AI biểu tượng): con người viết tri thức thành luật “nếu… thì…”. Rõ ràng, giải thích được, nhưng khó viết hết luật cho thế giới thật.",
  "<b>Học máy</b>: máy tự tìm quy luật từ dữ liệu. <b>Học sâu</b> là học máy dùng mạng nơ-ron nhiều lớp; <b>mô hình ngôn ngữ lớn</b> là học sâu trên lượng văn bản khổng lồ.",
  "Ba kiểu học: <b>có giám sát</b> (có đáp án), <b>không giám sát</b> (tự tìm nhóm), <b>tăng cường</b> (thưởng – phạt).",
  "Lịch sử AI có những “mùa đông” khi kỳ vọng vượt quá khả năng. Hiểu điều đó giúp ta đánh giá tỉnh táo các lời quảng cáo về AI hôm nay."
 ],
 q: [
  ["Học sâu là gì?", ["Học máy dùng mạng nơ-ron nhiều lớp", "Học thuộc thật nhiều luật", "Học vào ban đêm"], 0, "Học sâu (deep learning) là nhánh của học máy dùng mạng nơ-ron nhiều lớp."],
  ["Ưu điểm lớn nhất của AI dựa trên luật?", ["Giải thích được vì sao ra kết luận", "Tự học từ ảnh", "Không cần con người"], 0, "Mỗi kết luận đi theo một luật cụ thể, dễ kiểm tra."],
  ["“Mùa đông AI” là gì?", ["Thời kỳ niềm tin và đầu tư vào AI giảm mạnh", "Mùa AI hoạt động kém vì lạnh", "Tên một mô hình AI"], 0, "Xảy ra khi kỳ vọng quá cao mà kết quả không theo kịp."]
 ],
 s: [
  { k: "cover", img: "cs01-1", alt: "Hai bạn trẻ đứng trước tấm bản đồ AI khổng lồ phát sáng", ep: "Two Vietnamese young adults, a female university student about 20 and a male high school senior about 17, standing in front of a giant glowing wall map of artificial intelligence drawn like a fantasy world map with regions for rules, machine learning, deep learning and language models connected by rivers of light, Robi pointing with a tiny pointer, modern university library atrium", sub: "Trước khi đi sâu, hãy xem cả tấm bản đồ." },
  { k: "compare", title: "Hai trường phái AI", a: ["AI dựa trên luật", "Con người viết tri thức: “Nếu có lông và kêu meo thì là mèo”. Rõ ràng, giải thích được, nhưng không thể viết đủ luật để nhận ra một con mèo trong ảnh."], b: ["Học máy", "Cho máy xem 10.000 ảnh mèo và không mèo, máy tự tìm quy luật. Giỏi việc khó mô tả bằng lời, nhưng khó giải thích từng quyết định."] },
  { k: "cards", title: "Các vòng tròn lồng nhau", items: [["Trí tuệ nhân tạo", "Mọi kỹ thuật giúp máy làm việc cần trí thông minh"], ["Học máy", "Máy tự học quy luật từ dữ liệu"], ["Học sâu", "Học máy bằng mạng nơ-ron nhiều lớp"], ["Mô hình ngôn ngữ lớn", "Học sâu trên lượng văn bản khổng lồ, ví dụ các chatbot"]], n: "Vẽ 4 vòng tròn lồng nhau lên bảng. Hỏi lớp: chatbot nằm ở vòng nào? Bộ lọc thư rác? Máy tính bỏ túi?" },
  { k: "timeline", title: "Những mốc lớn", items: [["1956", "Tên gọi “trí tuệ nhân tạo” ra đời tại hội thảo Dartmouth"], ["1958", "Frank Rosenblatt giới thiệu perceptron, nơ-ron nhân tạo đầu tiên"], ["1970s–80s", "Thời của hệ chuyên gia; xen kẽ các “mùa đông AI”"], ["2012", "Mạng AlexNet thắng áp đảo cuộc thi ảnh ImageNet, học sâu bùng nổ"], ["2017", "Bài báo Transformer “Attention Is All You Need”"], ["2022", "ChatGPT ra mắt, mô hình ngôn ngữ lớn đến với mọi người"]] },
  { k: "concept", title: "Ba kiểu học của máy", big: "Có giám sát (có đáp án) · Không giám sát (tự tìm nhóm) · Tăng cường (thưởng – phạt).", ex: ["Ví dụ", "Lọc thư rác từ thư đã gắn nhãn (có giám sát); chia khách hàng thành nhóm (không giám sát); AI tự chơi cờ (tăng cường)."] },
  { k: "fact", text: "Đến năm 2012, mạng AlexNet đạt tỉ lệ lỗi top-5 khoảng 15% trong cuộc thi nhận diện ảnh ImageNet, trong khi đội đứng thứ hai khoảng 26%. Khoảng cách lớn đó khiến cả giới nghiên cứu chuyển sang học sâu.", n: "ImageNet có hơn 14 triệu ảnh gắn nhãn. Thành công nhờ 3 yếu tố cùng lúc: dữ liệu lớn, card đồ họa (GPU), và thuật toán." },
  { k: "split", img: "cs01-2", alt: "Hội trường hội nghị khoa học năm 1956 và phòng thí nghiệm hiện đại nối với nhau bằng dòng thời gian", ep: "Split cinematic scene: on the left a 1950s black-and-white style conference room with scientists around a chalkboard, on the right a bright modern AI lab with Vietnamese young engineers in their mid 20s working with large screens, a glowing timeline ribbon flowing from left to right connecting both eras, Robi walking along the ribbon", title: "Vì sao có “mùa đông AI”?", html: "<p class='big'>Kỳ vọng tăng nhanh hơn khả năng thật.</p><p>Thập niên 1970 và cuối 1980, nhiều lời hứa về AI không thành, tiền đầu tư rút mạnh. Bài học: đánh giá AI bằng <b>kết quả đo được</b>, không bằng lời quảng cáo.</p>" },
  { k: "try", q: "Kiểm tra số căn cước có đủ 12 chữ số, nên dùng gì?", opts: ["Một luật đơn giản", "Huấn luyện mạng nơ-ron"], a: 0, why: "Quy tắc đã rõ thì viết luật: nhanh, đúng tuyệt đối, dễ kiểm tra. Học máy dành cho việc khó mô tả bằng luật." },
  { k: "myth", items: [["Học máy luôn tốt hơn luật.", "Việc có quy tắc rõ (tính thuế, kiểm tra định dạng) thì luật tốt hơn: đúng 100%, giải thích được."], ["AI hôm nay đã “hiểu” như con người.", "Mô hình rất giỏi tìm quy luật thống kê, nhưng vẫn mắc lỗi mà con người không mắc."]] },
  { k: "act", title: "Thực hành", items: ["Chơi trò “Kỹ thuật nào hợp nhất?” trên trang khóa học.", "Liệt kê 5 ứng dụng AI bạn dùng hằng ngày, xếp vào 4 vòng tròn.", "Mở Google Colab, chạy thử một ô lệnh print để chuẩn bị cho các buổi sau (Phiếu 1).", "Đọc thêm: bài 1 khóa AI for Beginners của Microsoft (có bản tiếng Việt)."], link: ["Chơi trò chơi", "./#tro-choi"] },
  { k: "recap", items: ["Hai trường phái: luật viết tay và học từ dữ liệu.", "AI ⊃ học máy ⊃ học sâu ⊃ mô hình ngôn ngữ lớn.", "Ba kiểu học: có giám sát, không giám sát, tăng cường.", "Đánh giá AI bằng kết quả đo được, không bằng quảng cáo."] }
 ]
},
{
 p: 1, t: "Hệ chuyên gia và biểu diễn tri thức",
 g: "Xây một hệ chuyên gia nhỏ bằng luật, hiểu cách máy suy luận từ tri thức, và thấy được giới hạn của cách tiếp cận này.",
 pts: [
  "<b>Hệ chuyên gia</b> gồm 2 phần: <b>cơ sở tri thức</b> (các luật, sự kiện) và <b>bộ máy suy luận</b> (áp dụng luật để ra kết luận).",
  "Hai cách suy luận: <b>suy diễn tiến</b> (từ dữ kiện đi tới kết luận) và <b>suy diễn lùi</b> (từ giả thuyết đi kiểm tra dữ kiện).",
  "Tri thức còn có thể biểu diễn bằng <b>đồ thị khái niệm</b> (mèo — là — động vật có vú), nền tảng của các “đồ thị tri thức” trong công cụ tìm kiếm.",
  "Giới hạn: tốn công viết luật, khó cập nhật, gặp tình huống chưa có luật thì “bó tay”."
 ],
 q: [
  ["Hai phần chính của hệ chuyên gia?", ["Cơ sở tri thức và bộ máy suy luận", "Bàn phím và màn hình", "Dữ liệu ảnh và nhãn"], 0, "Luật và cơ chế áp dụng luật."],
  ["Suy diễn tiến là?", ["Từ dữ kiện đã biết, áp luật để tìm ra kết luận", "Đoán kết luận rồi bỏ qua dữ kiện", "Học từ thưởng phạt"], 0, "Dữ kiện → luật → kết luận."],
  ["Hệ chuyên gia gặp con vật chưa có luật thì sao?", ["Không kết luận được", "Tự học luật mới", "Đoán bừa và luôn đúng"], 0, "Đó là giới hạn: chỉ biết những gì đã được viết thành luật."]
 ],
 s: [
  { k: "cover", img: "cs02-1", alt: "Học sinh dùng thẻ luật để chơi trò đoán con vật với Rô-bi", ep: "A Vietnamese male high school student about 17 in a white school shirt sitting across a table from Robi playing a guessing game, glowing rule cards floating between them with simple icons of fur, feathers, fins and paws, a decision path lighting up toward a cat silhouette, cozy bright classroom corner", sub: "Trước khi máy biết học, người ta dạy máy bằng luật." },
  { k: "cards", title: "Hệ chuyên gia gồm gì?", items: [["Cơ sở tri thức", "Các luật “nếu… thì…” và sự kiện do chuyên gia cung cấp"], ["Bộ máy suy luận", "Chọn luật phù hợp, áp vào dữ kiện, rút ra kết luận"], ["Giao diện", "Hỏi người dùng dữ kiện, giải thích vì sao ra kết luận"]] },
  C("c02", { fit: "wide small", title: "Hệ chuyên gia đoán con vật", note: "<b>dieu_kien &lt;= dac_diem</b> nghĩa là mọi điều kiện của luật đều có trong đặc điểm quan sát được.", n: "Cho học viên thêm luật “có mai, bò chậm → rùa” rồi chạy lại với đặc điểm của rùa." }),
  { k: "compare", title: "Hai cách suy luận", a: ["Suy diễn tiến", "Biết: có lông, kêu meo → áp luật → kết luận: mèo. Đi từ dữ kiện tới kết luận."], b: ["Suy diễn lùi", "Giả thuyết: là chim? → cần kiểm tra: có lông vũ? biết bay? → hỏi người dùng. Đi từ mục tiêu về dữ kiện."] },
  { k: "fact", text: "Hệ chuyên gia MYCIN được phát triển ở Đại học Stanford đầu thập niên 1970 để gợi ý thuốc kháng sinh cho bệnh nhiễm trùng máu, với khoảng 600 luật. Trong các thử nghiệm, chất lượng gợi ý của nó được đánh giá ngang chuyên gia, nhưng chưa bao giờ được dùng chính thức trong bệnh viện.", n: "Lý do không dùng thật: trách nhiệm pháp lý, khó tích hợp vào quy trình bệnh viện thời đó. Gợi ý thảo luận: điều đó còn đúng với AI y tế hôm nay không?" },
  { k: "concept", title: "Đồ thị khái niệm", big: "Tri thức biểu diễn bằng nút (khái niệm) và cạnh (quan hệ).", ex: ["Ví dụ", "Mèo —là→ động vật có vú —là→ động vật. Biết “mèo là động vật có vú” và “động vật có vú thì thở bằng phổi” ⇒ suy ra “mèo thở bằng phổi”."] },
  { k: "split", img: "cs02-2", alt: "Đồ thị tri thức phát sáng nối các khái niệm như chòm sao", ep: "A Vietnamese female university student about 21 in a casual blazer standing inside a dark planetarium-like room where a glowing knowledge graph floats like constellations, nodes labeled by simple icons (cat, mammal, lungs, animal) connected by light lines, she traces a path with her finger, Robi holding a star lantern", title: "Vẫn còn sống trong AI hôm nay", html: "<p class='big'>Đồ thị tri thức giúp công cụ tìm kiếm trả lời “ai là tác giả của…”.</p><p>Hệ thống hiện đại thường <b>kết hợp</b>: mô hình học máy để hiểu câu hỏi, đồ thị tri thức hoặc luật để đảm bảo dữ kiện chính xác.</p>" },
  { k: "try", q: "Hệ chuyên gia nhận đặc điểm {có vảy, bò sát đất} và trả lời “chưa biết”. Cách sửa đúng là?", opts: ["Thêm luật mới cho bò sát", "Huấn luyện lại bằng ảnh"], a: 0, why: "Hệ chuyên gia chỉ biết những gì có trong cơ sở tri thức; muốn biết thêm phải viết thêm luật." },
  { k: "myth", items: [["Hệ chuyên gia đã lỗi thời, không ai dùng.", "Luật nghiệp vụ vẫn có mặt khắp nơi: kiểm tra hồ sơ, tính phí, cảnh báo. Chúng thường đi cùng học máy."], ["Càng nhiều luật càng thông minh.", "Nhiều luật dễ mâu thuẫn nhau và rất khó bảo trì."]] },
  { k: "act", title: "Thực hành", items: ["Chạy code hệ chuyên gia trên Colab.", "Thêm 4 luật mới (rùa, ếch, bò, gà), thử 6 bộ đặc điểm (Phiếu 2).", "Tìm một trường hợp 2 luật cùng đúng, xem máy chọn luật nào, vì sao.", "Vẽ đồ thị khái niệm 8 nút cho một chủ đề bạn thích."] },
  { k: "recap", items: ["Hệ chuyên gia = cơ sở tri thức + bộ máy suy luận.", "Suy diễn tiến (dữ kiện → kết luận), suy diễn lùi (mục tiêu → dữ kiện).", "Đồ thị khái niệm biểu diễn quan hệ giữa các khái niệm.", "Giới hạn: tốn công, khó cập nhật, gặp ca mới thì bó tay."] }
 ]
},
{
 p: 1, t: "Nơ-ron nhân tạo: perceptron",
 g: "Hiểu một nơ-ron nhân tạo tính toán ra sao, tự viết perceptron bằng Python thuần và thấy giới hạn của một nơ-ron.",
 pts: [
  "Nơ-ron nhân tạo: nhân mỗi đầu vào với một <b>trọng số</b>, cộng lại, thêm <b>độ lệch</b> (bias), rồi qua <b>hàm kích hoạt</b> để ra quyết định.",
  "<b>Perceptron học</b>: dự đoán sai thì chỉnh trọng số theo hướng làm giảm sai; dự đoán đúng thì giữ nguyên.",
  "Perceptron chỉ vẽ được <b>một đường thẳng</b> chia hai nhóm. Bài toán XOR không chia được bằng một đường thẳng nên một nơ-ron chịu thua.",
  "Tốc độ học (learning rate) quyết định mỗi lần chỉnh nhiều hay ít: quá lớn thì dao động, quá nhỏ thì học rất chậm."
 ],
 q: [
  ["Perceptron chỉnh trọng số khi nào?", ["Khi dự đoán sai", "Mỗi giây một lần", "Không bao giờ"], 0, "Sai = y − dự đoán; đúng thì phần chỉnh bằng 0."],
  ["Vì sao một perceptron không giải được XOR?", ["XOR không chia được bằng một đường thẳng", "XOR quá nhiều dữ liệu", "Perceptron không biết cộng"], 0, "Một nơ-ron chỉ tạo được một ranh giới thẳng."],
  ["Độ lệch (bias) có vai trò gì?", ["Dịch ngưỡng quyết định lên hoặc xuống", "Làm máy chạy nhanh hơn", "Xóa dữ liệu sai"], 0, "Bias cho phép đường ranh giới không bắt buộc đi qua gốc tọa độ."]
 ],
 s: [
  { k: "cover", img: "cs03-1", alt: "Nơ-ron nhân tạo phát sáng với các dây đầu vào và một nút quyết định", ep: "A giant glowing artificial neuron sculpture in a modern science museum hall, several luminous input wires flowing into a central sphere with a dial and a single output beam, a Vietnamese female high school student about 17 in a white school shirt adjusting a dial labeled with a weight icon while a male university student about 20 watches, Robi taking notes", sub: "Viên gạch nhỏ nhất của mọi mạng nơ-ron." },
  { k: "concept", title: "Một nơ-ron tính gì?", big: "Tổng = w1·x1 + w2·x2 + b. Nếu tổng > 0 thì đáp “có”, ngược lại đáp “không”.", ex: ["Ví dụ đời thường", "Có nên đi đá bóng? x1 = trời đẹp, x2 = bài tập còn nhiều. Trọng số w1 dương (thích đi), w2 âm (ngại đi). Tổng lớn hơn 0 thì đi."] },
  { k: "steps", title: "Perceptron học thế nào?", items: [["Đoán", "Tính tổng, so với 0, ra 1 hoặc 0"], ["So đáp án", "sai = y − dự đoán (0 hoặc ±1)"], ["Chỉnh", "w += tốc độ học × sai × x"], ["Lặp lại", "Qua toàn bộ dữ liệu nhiều vòng"]] },
  C("c03", { fit: "wide small", title: "Tự viết perceptron dự đoán đậu / rớt", note: "Trọng số giờ tự học dương (học nhiều → đậu), trọng số buổi vắng âm (vắng nhiều → rớt). Máy tự tìm ra điều đó từ 8 ví dụ.", n: "Dữ liệu là ví dụ học tập. Kiểm tra cùng lớp: cả 8 ví dụ đều được phân loại đúng với w1 = 0,3, w2 = −0,4, b = 0." }),
  { k: "table", title: "Thử tay với trọng số học được", head: ["Học sinh", "Tổng = 0,3·giờ − 0,4·vắng", "Kết luận"], rows: [["5 giờ, vắng 1", "1,5 − 0,4 = 1,1", "Đậu"], ["2 giờ, vắng 3", "0,6 − 1,2 = −0,6", "Rớt"], ["4 giờ, vắng 3", "1,2 − 1,2 = 0", "Rớt (không lớn hơn 0)"]] },
  { k: "fact", text: "Năm 1958, Frank Rosenblatt giới thiệu perceptron và chế tạo cỗ máy Mark I Perceptron. Năm 1969, Minsky và Papert chỉ ra một perceptron không giải được bài toán XOR, góp phần làm nghiên cứu mạng nơ-ron chững lại gần hai thập kỷ." },
  { k: "split", img: "cs03-2", alt: "Bốn chấm màu xếp chéo nhau, một đường thẳng không thể tách hai màu", ep: "A Vietnamese male university student about 20 standing at a huge interactive glass board showing four colored dots arranged in an X pattern (two orange diagonal, two teal diagonal), trying to separate them with one straight glowing ruler that clearly fails, Robi scratching its head, bright lecture room with tall windows", title: "Giới hạn: bài toán XOR", html: "<p>XOR: đúng khi <b>đúng một</b> trong hai đầu vào bằng 1.</p><p class='big'>(0,1) và (1,0) là “có”; (0,0) và (1,1) là “không”. Không đường thẳng nào tách được hai nhóm.</p><p>Lời giải: ghép nhiều nơ-ron thành nhiều lớp (buổi sau).</p>" },
  { k: "try", q: "Tốc độ học quá lớn thường gây ra điều gì?", opts: ["Trọng số dao động qua lại, khó ổn định", "Mô hình học nhanh và luôn chính xác hơn"], a: 0, why: "Mỗi lần chỉnh quá mạnh nên vượt qua điểm tốt, giống bẻ lái quá tay." },
  { k: "myth", items: [["Nơ-ron nhân tạo hoạt động giống hệt nơ-ron não.", "Chỉ mượn ý tưởng đơn giản: nhận tín hiệu, cộng có trọng số, kích hoạt. Não người phức tạp hơn rất nhiều."], ["Trọng số do lập trình viên đặt tay.", "Trọng số được học từ dữ liệu; lập trình viên chỉ đặt cách học."]] },
  { k: "act", title: "Thực hành", items: ["Chạy code perceptron trên Colab, ghi lại w1, w2, b.", "Đổi tốc độ học thành 1,0 và 0,01, so sánh kết quả (Phiếu 3).", "Thử dữ liệu XOR với perceptron, quan sát nó không học được.", "Tự tính tay 3 dự đoán theo bảng ở trên."] },
  { k: "recap", items: ["Nơ-ron = tổng có trọng số + độ lệch + hàm kích hoạt.", "Perceptron chỉnh trọng số khi đoán sai.", "Một nơ-ron chỉ tạo một ranh giới thẳng.", "XOR cần nhiều nơ-ron, nhiều lớp."] }
 ]
},
{
 p: 1, t: "Mạng nhiều lớp và lan truyền ngược",
 g: "Hiểu vì sao nhiều lớp nơ-ron giải được bài toán phức tạp, cách mạng tự sửa sai bằng lan truyền ngược, và tự viết mạng nhỏ giải XOR.",
 pts: [
  "<b>Mạng nhiều lớp</b> (MLP): lớp vào → một hay nhiều <b>lớp ẩn</b> → lớp ra. Mỗi lớp tạo ra đặc trưng mới từ lớp trước.",
  "<b>Hàm kích hoạt phi tuyến</b> (sigmoid, ReLU) giúp mạng vẽ được ranh giới cong. Thiếu nó, nhiều lớp cũng chỉ như một lớp.",
  "<b>Hàm mất mát</b> đo mức sai. <b>Gradient descent</b> (đi xuống dốc) chỉnh trọng số theo hướng làm mất mát giảm nhanh nhất.",
  "<b>Lan truyền ngược</b> (backpropagation) tính xem mỗi trọng số góp bao nhiêu vào cái sai, từ lớp ra ngược về lớp vào."
 ],
 q: [
  ["Vì sao cần hàm kích hoạt phi tuyến?", ["Để mạng vẽ được ranh giới cong", "Để chạy nhanh hơn", "Để giảm số dữ liệu"], 0, "Không có phi tuyến, chồng nhiều lớp vẫn chỉ là một phép biến đổi tuyến tính."],
  ["Lan truyền ngược dùng để làm gì?", ["Tính mỗi trọng số góp bao nhiêu vào lỗi", "Truyền dữ liệu từ máy này sang máy khác", "Xóa lớp ẩn"], 0, "Từ lỗi ở đầu ra, tính ngược về từng trọng số để chỉnh."],
  ["Gradient descent giống hình ảnh nào?", ["Người đi xuống dốc trong sương mù, mỗi bước chọn hướng dốc nhất", "Nhảy ngẫu nhiên", "Đứng yên chờ"], 0, "Mỗi bước nhỏ theo hướng làm mất mát giảm nhiều nhất."]
 ],
 s: [
  { k: "cover", img: "cs04-1", alt: "Mạng nơ-ron nhiều lớp phát sáng như một thành phố ánh đèn", ep: "Wide shot of a glowing multi-layer neural network rendered as a luminous city of light towers connected by bridges of light, signals flowing forward in teal and errors flowing backward in orange, a Vietnamese female AI engineering student about 22 with a tablet standing on a balcony overlooking it, Robi beside her, blue-hour sky", sub: "Một nơ-ron thì đơn giản. Hàng nghìn nơ-ron xếp lớp thì giải được bài khó." },
  { k: "cards", title: "Cấu trúc mạng nhiều lớp", items: [["Lớp vào", "Nhận dữ liệu: điểm ảnh, con số, từ ngữ"], ["Lớp ẩn", "Tự tạo đặc trưng mới: cạnh, hình dạng, ý nghĩa"], ["Lớp ra", "Đưa ra kết quả: xác suất mỗi lớp, một con số"]] },
  { k: "steps", title: "Một vòng huấn luyện", items: [["Lan truyền xuôi", "Dữ liệu đi qua các lớp, ra dự đoán"], ["Tính mất mát", "So dự đoán với đáp án"], ["Lan truyền ngược", "Tính phần lỗi của từng trọng số"], ["Cập nhật", "Chỉnh trọng số một bước nhỏ"]], n: "Liên hệ đạo hàm và quy tắc dây chuyền nếu lớp học đã học Toán 11–12. Không bắt buộc học công thức trong buổi này." },
  { k: "concept", title: "Đi xuống dốc trong sương mù", big: "Gradient descent: mỗi bước đi theo hướng mặt đất dốc xuống nhiều nhất, cho tới đáy thung lũng (mất mát nhỏ nhất).", ex: ["Tốc độ học", "Là độ dài mỗi bước. Bước quá dài thì nhảy qua đáy, quá ngắn thì đi mãi chưa tới."] },
  C("c04", { fit: "wide small", title: "Mạng 2–4–1 tự học XOR (numpy)", note: "Kết quả gần [0, 1, 1, 0]: đúng bảng XOR. Một nơ-ron làm không được, 4 nơ-ron ẩn làm được.", n: "Từng dòng: h là lớp ẩn, out là đầu ra, d2 và d1 là phần lỗi tính ngược. Hệ số 0,5 là tốc độ học." }),
  { k: "fact", text: "Năm 1986, Rumelhart, Hinton và Williams công bố bài báo phổ biến thuật toán lan truyền ngược cho mạng nhiều lớp. Đây là bước ngoặt giúp mạng nơ-ron hồi sinh sau thời gian bị chững lại. Năm 2024, Geoffrey Hinton cùng John Hopfield nhận giải Nobel Vật lý cho các công trình nền tảng về mạng nơ-ron." },
  { k: "split", img: "cs04-2", alt: "Người leo núi đi xuống thung lũng trong sương theo mũi tên dốc nhất", ep: "A Vietnamese young hiker man about 24 with a backpack walking down a misty mountain valley at dawn, glowing arrows on the ground pointing in the steepest downhill direction, a calm lake at the bottom marked with a soft golden glow, Robi floating ahead with a lantern, epic but calm landscape", title: "Vì sao đôi khi kẹt lại?", html: "<p>Địa hình mất mát có nhiều <b>thung lũng nhỏ</b>. Đi xuống dốc có thể dừng ở thung lũng nhỏ chứ không phải thấp nhất.</p><p class='big'>Mẹo thực tế: khởi tạo ngẫu nhiên khác nhau, dùng bộ tối ưu như Adam, chia dữ liệu thành lô nhỏ.</p>" },
  { k: "try", q: "Bỏ hết hàm sigmoid trong code XOR, mạng sẽ thế nào?", opts: ["Không học được XOR nữa", "Học nhanh hơn và vẫn đúng"], a: 0, why: "Thiếu phi tuyến, cả mạng chỉ còn là một phép biến đổi tuyến tính, giống một perceptron lớn." },
  { k: "myth", items: [["Càng nhiều lớp càng tốt.", "Mạng quá lớn so với dữ liệu dễ học vẹt và khó huấn luyện. Chọn kích thước vừa với bài toán."], ["Huấn luyện xong là mạng hiểu vì sao.", "Mạng chỉ tối ưu con số mất mát. Giải thích quyết định cần công cụ riêng."]] },
  { k: "act", title: "Thực hành", items: ["Chạy code XOR, ghi lại 4 kết quả.", "Đổi số nơ-ron ẩn thành 2 và 8, đổi seed, so sánh (Phiếu 4).", "Đổi tốc độ học 0,5 thành 5 và 0,01, quan sát.", "Vẽ sơ đồ mạng 2–4–1 và đánh dấu chiều lan truyền xuôi, ngược."] },
  { k: "recap", items: ["Mạng nhiều lớp tạo đặc trưng mới qua từng lớp.", "Hàm kích hoạt phi tuyến là bắt buộc.", "Gradient descent: đi xuống dốc mất mát.", "Lan truyền ngược tính lỗi của từng trọng số."] }
 ]
},
{
 p: 1, t: "Huấn luyện bằng thư viện và chuyện học vẹt",
 g: "Dùng scikit-learn huấn luyện mạng nơ-ron, nhận biết quá khớp và thiếu khớp, biết các cách chữa: thêm dữ liệu, thêm phạt, dừng sớm.",
 pts: [
  "Thực tế không ai tự viết lan truyền ngược: dùng thư viện <b>scikit-learn</b>, <b>PyTorch</b>, <b>TensorFlow/Keras</b>. Cùng ý tưởng, ít dòng code hơn.",
  "Luôn chia dữ liệu: <b>tập luyện</b> để học, <b>tập thi</b> để chấm. Không bao giờ chấm bằng dữ liệu đã học.",
  "<b>Quá khớp</b> (học vẹt): điểm luyện rất cao, điểm thi thấp. <b>Thiếu khớp</b>: cả hai đều thấp.",
  "Chữa quá khớp: <b>thêm dữ liệu</b>, <b>thêm phạt</b> (regularization, tham số alpha), <b>dừng sớm</b>, mô hình nhỏ hơn."
 ],
 q: [
  ["Điểm luyện 1,00, điểm thi 0,78 là dấu hiệu gì?", ["Quá khớp", "Thiếu khớp", "Mô hình hoàn hảo"], 0, "Học thuộc dữ liệu luyện nhưng không tổng quát."],
  ["Cách nào KHÔNG giúp chữa quá khớp?", ["Chấm điểm bằng chính tập luyện", "Thêm dữ liệu", "Thêm phạt (alpha)"], 0, "Chấm bằng tập luyện che giấu vấn đề chứ không chữa."],
  ["Vì sao phải để riêng tập thi?", ["Để đo khả năng làm bài mới", "Để máy học nhanh hơn", "Để tiết kiệm bộ nhớ"], 0, "Giống đề thi thật: chưa từng thấy trước."]
 ],
 s: [
  { k: "cover", img: "cs05-1", alt: "Rô-bi đọc thuộc lòng sách giải nhưng lúng túng trước đề thi mới", ep: "A comedic exam room scene: Robi sitting at a desk having memorized a huge stack of answer books perfectly but sweating in confusion at a brand-new exam paper, next to it a Vietnamese female student about 18 in a white school shirt calmly solving it with understanding, a young Vietnamese teacher about 30 smiling knowingly, bright classroom", sub: "Thuộc lòng đáp án không có nghĩa là biết làm bài." },
  { k: "table", title: "Ba thư viện phổ biến", head: ["Thư viện", "Hợp với", "Ghi chú"], rows: [["scikit-learn", "Học máy cổ điển, mạng nhỏ, học tập", "Dễ nhất, chạy tốt trên máy thường"], ["PyTorch", "Nghiên cứu, học sâu linh hoạt", "Phổ biến trong giới nghiên cứu"], ["TensorFlow / Keras", "Học sâu, triển khai sản phẩm", "Keras viết gọn, dễ bắt đầu"]], note: "Khóa AI for Beginners của Microsoft có bản code cho cả PyTorch và TensorFlow để bạn đọc thêm." },
  { k: "compare", title: "Quá khớp và thiếu khớp", a: ["Quá khớp (học vẹt)", "Mô hình quá phức tạp so với dữ liệu: nhớ cả nhiễu. Luyện gần 100%, thi kém hẳn."], b: ["Thiếu khớp", "Mô hình quá đơn giản: chưa nắm được quy luật. Luyện và thi đều thấp."] },
  C("c05", { fit: "wide small", title: "Thí nghiệm: ít dữ liệu, thêm phạt, thêm dữ liệu", note: "Cùng mạng 200–200 nơ-ron. 40 mẫu: luyện 1,00 nhưng thi 0,78. Thêm phạt: thi 0,81. Thêm dữ liệu (300 mẫu): thi 0,85.", n: "make_moons tạo dữ liệu hai “mặt trăng” có nhiễu, có sẵn trong scikit-learn nên không cần tải. random_state cố định để cả lớp ra cùng số." }),
  { k: "steps", title: "Quy trình chuẩn", items: [["Chia dữ liệu", "Luyện / thi (thường 80/20)"], ["Huấn luyện", "Chỉ dùng tập luyện"], ["Chấm", "So điểm luyện và điểm thi"], ["Chữa", "Thêm dữ liệu, phạt, dừng sớm"], ["Chấm lại", "Chỉ trên tập thi, không “học theo đề”"]] },
  { k: "fact", text: "Trong các cuộc thi học máy như Kaggle, nhiều đội đứng đầu bảng xếp hạng công khai rồi tụt hạng mạnh khi chấm bằng tập dữ liệu ẩn cuối cùng. Lý do thường gặp: chỉnh mô hình quá sát theo bảng điểm công khai, một dạng quá khớp." },
  { k: "split", img: "cs05-2", alt: "Hai đường cong điểm luyện và điểm thi tách xa nhau trên màn hình", ep: "A Vietnamese young data scientist woman about 25 in a smart casual shirt pointing at a large monitor showing two learning curves where the training line climbs to the top while the test line flattens and drops, a sticky note with a warning icon on the screen edge, a colleague man about 28 nodding, bright modern tech office", title: "Đọc đường cong học tập", html: "<p>Vẽ điểm luyện và điểm thi theo số vòng huấn luyện.</p><p class='big'>Hai đường bắt đầu <b>tách xa nhau</b> là lúc nên dừng: đó là ý tưởng của <b>dừng sớm</b>.</p>" },
  { k: "try", q: "Mô hình đạt luyện 0,61, thi 0,59 trên bài toán 2 lớp. Nên làm gì trước?", opts: ["Dùng mô hình mạnh hơn hoặc thêm đặc trưng", "Thêm phạt cho mô hình"], a: 0, why: "Đây là thiếu khớp: mô hình chưa đủ sức. Thêm phạt chỉ làm nó yếu thêm." },
  { k: "myth", items: [["Điểm luyện cao là mô hình tốt.", "Chỉ điểm thi trên dữ liệu chưa thấy mới nói lên mô hình tốt hay không."], ["Gặp quá khớp thì luôn phải đổi mô hình.", "Nhiều khi chỉ cần thêm dữ liệu hoặc thêm phạt."]] },
  { k: "act", title: "Thực hành", items: ["Chạy thí nghiệm, ghi bảng 3 dòng (Phiếu 5).", "Đổi alpha thành 3,0 và 10,0: khi nào phạt quá tay thành thiếu khớp?", "Chơi trò “Mô hình có đang học vẹt?”.", "Mở Phòng tập thiết kế dự án AI, viết bản thiết kế đủ 6/6."], link: ["Mở phòng tập", "./#phong-tap-prompt"] },
  { k: "recap", items: ["Dùng thư viện: scikit-learn, PyTorch, TensorFlow.", "Luôn chấm trên tập thi riêng.", "Quá khớp: luyện cao, thi thấp. Thiếu khớp: cả hai thấp.", "Chữa: thêm dữ liệu, thêm phạt, dừng sớm."] }
 ]
},
{
 p: 2, t: "Máy nhìn ảnh: điểm ảnh và tích chập",
 g: "Hiểu ảnh là ma trận số, cách bộ lọc tích chập tìm cạnh, và ý tưởng của mạng nơ-ron tích chập (CNN).",
 pts: [
  "Ảnh số là <b>ma trận số</b>: ảnh xám mỗi điểm 0–255; ảnh màu có 3 kênh đỏ, xanh lá, xanh dương.",
  "<b>Tích chập</b>: trượt một ô lọc nhỏ (ví dụ 3×3) khắp ảnh, nhân từng ô rồi cộng. Bộ lọc khác nhau tìm ra đặc trưng khác nhau: cạnh dọc, cạnh ngang, làm mờ.",
  "<b>Mạng tích chập (CNN)</b> tự học các bộ lọc: lớp đầu tìm cạnh, lớp sau ghép thành hình, lớp sâu nhận ra vật thể.",
  "<b>Gộp</b> (pooling) thu nhỏ ảnh đặc trưng, giữ thông tin quan trọng, giảm tính toán."
 ],
 q: [
  ["Ảnh màu thường có mấy kênh?", ["3 (đỏ, xanh lá, xanh dương)", "1", "10"], 0, "Mỗi điểm ảnh có 3 giá trị RGB."],
  ["Bộ lọc [-1, 0, 1] trượt ngang trên ảnh tìm ra gì?", ["Cạnh dọc (chỗ sáng tối đổi theo chiều ngang)", "Màu đỏ", "Khuôn mặt"], 0, "Nó đo độ chênh giữa bên phải và bên trái."],
  ["Điểm khác biệt chính của CNN so với lọc ảnh thủ công?", ["CNN tự học bộ lọc từ dữ liệu", "CNN không dùng số", "CNN chỉ làm việc với ảnh đen trắng"], 0, "Bộ lọc là trọng số được học."]
 ],
 s: [
  { k: "cover", img: "cs06-1", alt: "Bức ảnh con mèo tách ra thành lưới số khổng lồ", ep: "A large photo of an orange cat on a gallery wall dissolving into a giant floating grid of glowing numbers like pixels, a Vietnamese male high school student about 17 in a white school shirt reaching to touch one glowing pixel cube showing a number, a female university student about 20 holding a magnifier, Robi on a ladder, bright modern art-science museum", sub: "Với máy tính, một bức ảnh chỉ là một bảng số rất lớn." },
  { k: "concept", title: "Ảnh là ma trận số", big: "Ảnh xám 28×28 = 784 con số từ 0 (đen) đến 255 (trắng).", ex: ["Ảnh màu", "Ảnh 1920×1080 có 3 kênh màu: hơn 6 triệu con số. Đó là lý do xử lý ảnh cần nhiều tính toán."] },
  C("c06", { fit: "wide small", title: "Tự làm phép tích chập tìm cạnh dọc", note: "Ảnh trái tối (0), phải sáng (9). Bộ lọc cho số lớn (27) đúng ở chỗ chuyển từ tối sang sáng, còn vùng đều màu cho 0.", n: "Cho học viên đổi bộ lọc thành [[-1,-1,-1],[0,0,0],[1,1,1]] và tạo ảnh có cạnh ngang để thấy bộ lọc cạnh ngang." }),
  { k: "table", title: "Vài bộ lọc quen thuộc", head: ["Bộ lọc", "Tác dụng"], rows: [["[-1 0 1] lặp 3 hàng", "Tìm cạnh dọc"], ["[-1 -1 -1 / 0 0 0 / 1 1 1]", "Tìm cạnh ngang"], ["Tất cả bằng 1/9", "Làm mờ (lấy trung bình)"], ["Tâm 5, bốn bên −1", "Làm nét"]] },
  { k: "steps", title: "CNN nhìn ảnh theo tầng", items: [["Lớp đầu", "Cạnh, góc, đốm màu"], ["Lớp giữa", "Hình dạng: mắt, tai, bánh xe"], ["Lớp sâu", "Vật thể: mèo, ô tô"], ["Lớp ra", "Xác suất từng loại"]] },
  { k: "fact", text: "Bộ dữ liệu ImageNet có hơn 14 triệu ảnh được gắn nhãn thủ công. Phần lớn nhãn được làm qua dịch vụ thuê người làm việc nhỏ trên mạng (crowdsourcing), cho thấy phía sau AI là rất nhiều công sức con người." },
  { k: "split", img: "cs06-2", alt: "Các lớp của mạng tích chập hiện ra như những tấm kính chồng nhau", ep: "Side view of a series of large transparent glass panels floating in a row inside a bright lab, the first panels showing simple edge patterns, the middle panels showing shapes like eyes and wheels, the last panel showing a clear cat silhouette, a Vietnamese female AI student about 22 walking alongside the panels with a tablet, Robi riding on her shoulder", title: "Học chuyển giao", html: "<p>Huấn luyện CNN từ đầu cần hàng triệu ảnh và máy mạnh.</p><p class='big'>Thực tế: lấy một mạng <b>đã học sẵn</b> trên ImageNet, chỉ huấn luyện lại lớp cuối cho bài toán của mình với vài trăm ảnh.</p><p>Teachable Machine (đã học ở THCS) dùng đúng ý tưởng này.</p>" },
  { k: "try", q: "Muốn AI nhận ra 3 loại lá cây với 300 ảnh tự chụp, cách nào hợp lý nhất?", opts: ["Học chuyển giao từ mạng đã học sẵn", "Huấn luyện CNN từ đầu"], a: 0, why: "300 ảnh quá ít để học từ đầu; học chuyển giao tận dụng đặc trưng đã học từ hàng triệu ảnh." },
  { k: "myth", items: [["Máy “nhìn” ảnh giống mắt người.", "Máy chỉ thấy các con số. Đổi vài điểm ảnh khéo léo có thể khiến mô hình nhận sai hoàn toàn."], ["Ảnh càng to thì nhận diện càng tốt.", "Thường ảnh được thu nhỏ về 224×224 trước khi đưa vào mô hình."]] },
  { k: "act", title: "Thực hành", items: ["Chạy code tích chập, đổi sang bộ lọc cạnh ngang (Phiếu 6).", "Tự vẽ ảnh 6×6 hình chữ L bằng số, tìm cả cạnh dọc và ngang.", "Dùng Teachable Machine huấn luyện nhận diện 3 đồ vật, ghi độ tin cậy.", "Đọc thêm: bài Thị giác máy tính trong AI for Beginners."], link: ["Mở Teachable Machine", "https://teachablemachine.withgoogle.com"] },
  { k: "recap", items: ["Ảnh là ma trận số, ảnh màu có 3 kênh.", "Tích chập: trượt bộ lọc, nhân rồi cộng.", "CNN tự học bộ lọc theo tầng: cạnh → hình → vật.", "Học chuyển giao: dùng lại mạng đã học sẵn."] }
 ]
}
]
};
})();
