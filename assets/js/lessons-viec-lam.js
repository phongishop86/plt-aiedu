/* Cấp AI và Cơ hội việc làm: 8 buổi × 120 phút.
   Số liệu thị trường đã tra nguồn (12/2026): WEF Future of Jobs 2025; Stanford Digital Economy Lab "Canaries in the Coal Mine?";
   ITviec (điểm tin quý 2, quý 3/2025); CareerViet qua VnExpress (03/11/2025); VINASA qua VnExpress; cảnh báo lừa đảo việc làm của Công an các địa phương.
   Nội dung nói chung, không gắn một doanh nghiệp hay ngành cụ thể. */
(function () {
window.AIEDU_LEVEL = {
key: "plt-aiedu-viec-lam-v1",
level: "AI và Cơ hội việc làm",
age: "Từ 17 tuổi: học sinh cuối cấp, sinh viên, người tìm việc, người muốn chuyển nghề",
factLabel: "Số liệu đáng chú ý",
recapLabel: "Ghi nhớ hôm nay",
parts: {
  1: { cls: "p1", name: "Phần 1 · Hiểu thị trường" },
  2: { cls: "p2", name: "Phần 2 · Xây hồ sơ năng lực" },
  3: { cls: "p3", name: "Phần 3 · Kiếm việc và đi đường dài" }
},
gym: {
  tag: "Buổi 5 · Viết kinh nghiệm cho CV",
  title: "Phòng tập viết kinh nghiệm cho CV",
  intro: "Viết một gạch đầu dòng kinh nghiệm (hoặc một câu trả lời phỏng vấn theo STAR). Máy chấm theo 6 tiêu chí của nhà tuyển dụng. Bài chấm chạy ngay trên máy, không gửi đi đâu.",
  unit: "tiêu chí",
  checks: [
    ["Động từ hành động", "Bắt đầu bằng việc bạn đã làm", "(xây dựng|thiết kế|viết|tạo|tự động hóa|phân tích|tổ chức|triển khai|giảm|tăng|rút ngắn|hướng dẫn|đào tạo|lập|dựng|huấn luyện|thu thập)", "Mở đầu bằng động từ: “Tự động hóa…”, “Xây dựng…”, “Phân tích…”."],
    ["Bối cảnh", "Việc gì, cho ai, vì sao", "(cho (nhóm|lớp|khách|cửa hàng|bộ phận|câu lạc bộ|\\d+)|nhóm \\d+|của cửa hàng|vì |khi |dự án )", "Thêm bối cảnh: “…cho nhóm 6 người, vì báo cáo tuần mất nhiều giờ làm tay.”"],
    ["Công cụ", "Bạn đã dùng gì", "(python|excel|sheets|apps script|colab|github|chatbot|ai|power bi|sql|canva|figma|notebooklm|pandas|scikit)", "Ghi công cụ cụ thể: “bằng Python (pandas) và Google Sheets”."],
    ["Kết quả có số", "Đo được, so trước – sau", "(\\d+\\s*(%|phút|giờ|ngày|lần|người|bài|file|đơn|triệu|nghìn|sản phẩm))", "Thêm con số: “từ 3 giờ xuống 20 phút mỗi tuần”."],
    ["Vai trò của bạn", "Bạn làm phần nào, AI làm phần nào", "(tôi tự|em tự|mình tự|tự viết|tự làm|tự kiểm|phụ trách|chịu trách nhiệm|phần của tôi|ai hỗ trợ|ai gợi ý)", "Nói rõ phần bạn làm: “Tôi tự viết phần xử lý, dùng AI hỗ trợ gợi ý code và tự kiểm tra lại.”"],
    ["Kiểm chứng được", "Có link, sản phẩm, người xác nhận", "(github|link|demo|portfolio|trang web|video|người hướng dẫn|xác nhận|chứng chỉ)", "Thêm bằng chứng: “(mã nguồn trên GitHub, có video demo)”."]
  ],
  privacy: "(\\b0\\d{9}\\b|mật khẩu|số tài khoản|cccd|căn cước|địa chỉ nhà|tên khách hàng|bí mật|nội bộ|doanh thu thật)",
  privacyMsg: "<b>Đèn đỏ!</b> CV và hồ sơ năng lực không được chứa dữ liệu riêng tư hay bí mật của nơi bạn từng làm (tên khách hàng, số liệu nội bộ, mật khẩu…). Hãy nói về <b>cách làm và mức cải thiện</b>, bỏ chi tiết nhận dạng.",
  samples: [
    "Làm báo cáo bằng AI.",
    "Tự động hóa báo cáo tuần cho nhóm 6 người bằng Python (pandas) và Google Sheets, rút ngắn từ 3 giờ xuống 20 phút mỗi tuần. Tôi tự viết phần xử lý dữ liệu, dùng AI hỗ trợ gợi ý code và tự kiểm tra lại từng con số. Mã nguồn trên GitHub, có video demo.",
    "Thành thạo AI, Python, Excel, làm việc nhóm tốt, chịu được áp lực.",
    "Phân tích 1.200 bình luận khách hàng của cửa hàng bằng Colab, tìm ra 3 lý do phàn nàn chính."
  ]
},
games: [
  { tag: "Buổi 1", title: "AI làm thay hay chỉ hỗ trợ?",
    choices: [["g", "AI làm phần lớn", "l-g"], ["y", "AI hỗ trợ, người quyết", "l-y"], ["r", "Con người là chính", "l-r"]],
    items: [
      ["Nhập 500 hóa đơn giấy vào bảng tính", "g", "Việc lặp lại, có khuôn mẫu: AI đọc chữ từ ảnh làm phần lớn, người chỉ kiểm tra mẫu."],
      ["Dịch bản nháp thư giới thiệu sản phẩm sang tiếng Anh", "y", "AI dịch nhanh, nhưng người phải đọc lại giọng văn và thuật ngữ trước khi gửi."],
      ["An ủi, tư vấn cho một khách hàng đang rất bức xúc", "r", "Cần sự thấu cảm và quyền quyết định đền bù: con người là chính, AI chỉ gợi ý lời lẽ."],
      ["Viết code một trang web giới thiệu đơn giản", "y", "AI viết nhanh, người kiểm tra, sửa lỗi, chịu trách nhiệm về bảo mật."],
      ["Tóm tắt 20 bài báo để chuẩn bị họp", "g", "AI tóm tắt rất tốt, người chỉ cần đối chiếu các con số quan trọng."],
      ["Quyết định tuyển ai vào nhóm", "r", "Quyết định ảnh hưởng đến con người: phải do người chịu trách nhiệm, không giao cho máy."],
      ["Lên ý tưởng 10 tiêu đề video", "g", "Việc sáng tạo nháp, sai không gây hại: AI làm nhiều, người chọn."],
      ["Sửa ống nước, lắp điện tại nhà khách", "r", "Việc tay chân tại hiện trường: AI chỉ giúp tra cứu, chưa làm thay được."]
    ] },
  { tag: "Buổi 7", title: "Tin tuyển dụng: thật hay bẫy?",
    choices: [["g", "Có vẻ thật", "l-g"], ["y", "Cần xác minh thêm", "l-y"], ["r", "Bẫy lừa đảo", "l-r"]],
    items: [
      ["“Việc nhẹ lương cao, thả tim video TikTok, 500k/ngày, nạp tiền trước để nhận nhiệm vụ”", "r", "Bắt nạp tiền trước để “làm nhiệm vụ” là kịch bản lừa đảo kinh điển."],
      ["Tin trên trang tuyển dụng có tên công ty, mã số thuế, địa chỉ, mô tả việc và mức lương rõ, phỏng vấn tại văn phòng", "g", "Đủ thông tin kiểm chứng được. Vẫn nên tra mã số thuế và đánh giá công ty."],
      ["“Tuyển gấp CTV, chỉ cần cho thuê tài khoản ngân hàng, mỗi tháng 3 triệu”", "r", "Bán, cho thuê tài khoản ngân hàng có thể bị xử lý hình sự vì tiếp tay cho lừa đảo, rửa tiền."],
      ["Người lạ nhắn Zalo tự xưng nhân viên tuyển dụng của một tập đoàn lớn, mời làm việc online", "y", "Có thể là mạo danh. Kiểm tra trên trang chính thức của tập đoàn, gọi số tổng đài công khai."],
      ["Công ty yêu cầu đóng 2 triệu “phí hồ sơ, đồng phục” trước khi nhận việc", "r", "Nơi tuyển dụng đàng hoàng không thu phí của ứng viên trước khi làm."],
      ["Lương cao bất thường, làm ở nước ngoài, “chỉ cần ngồi máy tính”, lo vé máy bay", "r", "Dấu hiệu của đường dây đưa người ra nước ngoài làm việc cho các sòng bạc, trung tâm lừa đảo."],
      ["Bài kiểm tra kỹ năng làm tại nhà 2 giờ, nộp qua email công ty, không thu phí", "g", "Bình thường. Chỉ cảnh giác nếu bài làm quá lớn, giống làm không công một dự án thật."],
      ["Phỏng vấn video, người phỏng vấn tắt camera và yêu cầu chụp CCCD hai mặt gửi ngay", "y", "Không gửi giấy tờ trước khi có thư mời làm việc chính thức và đã xác minh công ty."]
    ] }
],
lessons: [
{
 p: 1, t: "Bản đồ nghề nghiệp trong thời AI",
 g: "Hiểu AI thay đổi công việc ở mức “đầu việc” chứ không phải cả nghề, nhận ra ba nhóm cơ hội nghề nghiệp, và biết các xu hướng lớn đến năm 2030.",
 pts: [
  "AI thay đổi <b>đầu việc</b> trước, rồi mới thay đổi <b>cả nghề</b>. Một nghề gồm nhiều đầu việc: AI làm tốt vài việc, con người vẫn giữ những việc cần phán đoán, thấu cảm, chịu trách nhiệm.",
  "Ba nhóm cơ hội: <b>nghề xây dựng AI</b> (kỹ sư AI, dữ liệu, bảo mật), <b>nghề dùng AI giỏi</b> (mọi nghề cộng thêm AI), <b>nghề mới quanh AI</b> (đánh giá, kiểm thử, quản trị, đào tạo AI).",
  "Báo cáo Tương lai việc làm 2025 của Diễn đàn Kinh tế Thế giới (WEF): đến 2030 dự kiến tạo ra 170 triệu việc làm và mất đi 92 triệu, tăng ròng 78 triệu.",
  "Người được lợi không phải người “biết AI” chung chung, mà là người <b>giỏi nghề của mình và biết dùng AI</b> để làm tốt hơn."
 ],
 q: [
  ["AI thường thay đổi công việc theo cách nào trước?", ["Thay từng đầu việc trong một nghề", "Xóa sổ cả nghề trong một đêm", "Không thay đổi gì"], 0, "Mỗi nghề là tập hợp nhiều đầu việc; AI tự động hóa một phần trong đó."],
  ["Theo WEF 2025, đến 2030 thế giới tăng ròng khoảng bao nhiêu việc làm?", ["78 triệu", "170 triệu", "Giảm 92 triệu"], 0, "170 triệu việc mới trừ 92 triệu việc mất đi = tăng ròng 78 triệu."],
  ["Nhóm nào được hưởng lợi nhiều nhất?", ["Người giỏi nghề và biết dùng AI", "Người chỉ biết dùng chatbot", "Người tránh xa AI"], 0, "Chuyên môn cộng công cụ mới là lợi thế bền vững."]
 ],
 s: [
  { k: "cover", img: "vl01-1", alt: "Những người trẻ Việt Nam đứng trước tấm bản đồ nghề nghiệp phát sáng", ep: "Five Vietnamese young adults aged 18 to 35, a final-year university student with a backpack, a young office worker, a technician in work uniform, a young mother returning to work and a young man changing careers, standing together in front of a huge glowing career map wall with paths labeled by icons for building AI, using AI and new AI jobs, Robi pointing at a fork in the road, bright modern career center", sub: "AI không lấy đi tương lai của bạn. Nó vẽ lại tấm bản đồ." },
  { k: "concept", title: "Nghề và đầu việc", big: "Một nghề = nhiều đầu việc. AI làm thay vài đầu việc, không phải cả nghề.", ex: ["Ví dụ: nghề biên tập viên", "Soát lỗi chính tả, gợi ý tiêu đề: AI làm tốt. Chọn đề tài, kiểm chứng nguồn, chịu trách nhiệm về bài báo: vẫn là con người."], n: "Cho lớp chọn một nghề quen thuộc, liệt kê 8–10 đầu việc lên bảng, rồi đánh dấu việc nào AI làm được." },
  { k: "cards", title: "Ba nhóm cơ hội nghề nghiệp", items: [["Xây dựng AI", "Kỹ sư AI/học máy, kỹ sư dữ liệu, vận hành mô hình, bảo mật hệ thống AI"], ["Dùng AI giỏi", "Mọi nghề: kế toán, bán hàng, thiết kế, giáo viên, kỹ thuật viên… làm nhanh và tốt hơn nhờ AI"], ["Nghề mới quanh AI", "Đánh giá và gắn nhãn dữ liệu, kiểm thử AI, quản trị rủi ro AI, đào tạo người dùng AI"]], n: "Nhấn mạnh: nhóm 2 đông người nhất và ai cũng vào được, không cần học lại từ đầu." },
  { k: "fact", text: "Báo cáo Tương lai việc làm 2025 của WEF (khảo sát hơn 1.000 doanh nghiệp, 55 nền kinh tế): đến 2030 dự kiến tạo 170 triệu việc làm mới, mất 92 triệu, tăng ròng 78 triệu. Tổng biến động bằng khoảng 22% số việc làm hiện nay.", n: "Nguồn: weforum.org, công bố 7–8/1/2025. Đây là dự báo dựa trên khảo sát doanh nghiệp, không phải con số chắc chắn." },
  { k: "table", title: "Nghề tăng nhanh và giảm nhanh nhất (WEF 2025)", head: ["Tăng nhanh nhất (tỉ lệ %)", "Giảm nhanh nhất (tỉ lệ %)"], rows: [["Chuyên gia dữ liệu lớn", "Nhân viên văn thư bưu chính"], ["Kỹ sư công nghệ tài chính", "Nhân viên nhập liệu"], ["Chuyên gia AI và học máy", "Thu ngân, nhân viên bán vé"], ["Lập trình viên phần mềm, ứng dụng", "Trợ lý hành chính, thư ký"]], n: "Tăng nhiều nhất về số lượng tuyệt đối lại là các nghề “nền kinh tế lõi”: tài xế giao hàng, nhân viên chăm sóc, giáo viên, nông dân. AI không phải lực duy nhất thay đổi thị trường." },
  { k: "split", img: "vl01-2", alt: "Nhân viên văn phòng làm việc cùng trợ lý AI trên nhiều màn hình", ep: "A Vietnamese woman in her early 30s working at a bright modern desk with two monitors, an AI assistant panel drafting a report on one screen while she reviews and highlights numbers on the other, a colleague in his 40s leaning in to discuss, Robi holding a checklist, plants and city view through glass walls", title: "Ai được lợi nhất?", html: "<p class='big'>Người giỏi nghề + biết dùng AI.</p><p>Một kế toán biết dùng AI để đối chiếu số liệu, một thợ kỹ thuật biết hỏi AI tra sơ đồ, một giáo viên biết dùng AI soạn phiếu bài tập: họ không bị thay, họ <b>làm được nhiều hơn</b>.</p>" },
  { k: "try", q: "Đầu việc nào AI khó làm thay nhất?", opts: ["Thương lượng giá với một khách hàng lâu năm", "Viết bản nháp email chào hàng"], a: 0, why: "Thương lượng cần hiểu mối quan hệ, đọc cảm xúc và chịu trách nhiệm quyết định. Bản nháp email thì AI làm rất nhanh." },
  { k: "myth", items: [["AI sẽ lấy hết việc làm.", "Dự báo của WEF vẫn là tăng ròng việc làm đến 2030; nhiều nghề thay đổi cách làm hơn là biến mất."], ["Muốn làm nghề AI phải giỏi toán, học lại từ đầu.", "Phần lớn cơ hội nằm ở nhóm “dùng AI giỏi” trong chính nghề bạn đang làm."], ["Nghề nào cũng an toàn như nhau.", "Nghề có nhiều đầu việc lặp lại, theo khuôn mẫu (nhập liệu, soạn văn mẫu) chịu tác động sớm nhất."]] },
  { k: "act", title: "Thực hành", items: ["Chơi trò “AI làm thay hay chỉ hỗ trợ?” trên trang khóa học.", "Chọn nghề bạn đang làm hoặc muốn làm, liệt kê 10 đầu việc (Phiếu 1).", "Đánh dấu mỗi việc: AI làm phần lớn / AI hỗ trợ / con người là chính.", "Viết 2 câu: kỹ năng nào của bạn khó bị thay thế nhất?"], link: ["Chơi trò chơi", "./#tro-choi"] },
  { k: "recap", items: ["AI thay đổi đầu việc trước, cả nghề sau.", "Ba nhóm cơ hội: xây AI, dùng AI giỏi, nghề mới quanh AI.", "WEF 2025: +170 triệu, −92 triệu, tăng ròng 78 triệu việc làm đến 2030.", "Lợi thế bền vững = giỏi nghề + biết dùng AI."] }
 ]
},
{
 p: 1, t: "Thị trường việc làm AI ở Việt Nam",
 g: "Đọc đúng các số liệu tuyển dụng AI ở Việt Nam, hiểu doanh nghiệp đang tìm kỹ năng gì, và nhận ra thách thức với người mới vào nghề.",
 pts: [
  "Nhu cầu tuyển người làm dữ liệu, AI, học máy ở Việt Nam tăng mạnh trong 2025; Python và tiếng Anh là hai kỹ năng được yêu cầu tăng nhanh.",
  "Doanh nghiệp đã dùng AI nhiều nhưng ít nơi triển khai trọn vẹn: khoảng cách đó chính là cơ hội cho người biết đưa AI vào công việc thật.",
  "Người mới vào nghề gặp khó hơn: nghiên cứu ở Mỹ cho thấy việc làm của người 22–25 tuổi trong các nghề chịu ảnh hưởng nhiều bởi AI tụt lại so với nhóm khác, chủ yếu do <b>tuyển ít đi</b>.",
  "Đọc số liệu tỉnh táo: “số tin tuyển dụng tăng 42%” không có nghĩa là “số người được tuyển tăng 42%”."
 ],
 q: [
  ["Theo ITviec quý 3/2025, tin tuyển dụng Data/AI/ML tăng bao nhiêu so với cùng kỳ?", ["Khoảng 42%", "Khoảng 2,7%", "Giảm 42%"], 0, "Tổng tin IT chỉ tăng 2,7%, còn nhóm Data/AI/ML tăng 42,1%."],
  ["“Số tin tuyển dụng tăng 42%” nghĩa là?", ["Số bài đăng tuyển tăng, chưa chắc số người được nhận tăng tương ứng", "Số người được tuyển tăng 42%", "Lương tăng 42%"], 0, "Một vị trí có thể đăng nhiều lần, nhiều tin không tuyển được ai."],
  ["Nghiên cứu “Canaries in the Coal Mine” của Stanford thấy điều gì?", ["Người trẻ 22–25 tuổi trong nghề chịu ảnh hưởng nhiều bởi AI có việc làm tụt lại, chủ yếu do tuyển ít đi", "AI đã gây thất nghiệp hàng loạt", "Lương của mọi người giảm mạnh"], 0, "Nhóm tác giả không thấy mất việc trên diện rộng, nhưng người mới vào nghề bị ảnh hưởng rõ."]
 ],
 s: [
  { k: "cover", img: "vl02-1", alt: "Hội chợ việc làm công nghệ đông người trẻ tại Việt Nam", ep: "A busy bright technology job fair hall in Ho Chi Minh City, Vietnamese university students and young professionals aged 20 to 35 visiting booths with large screens showing data charts and AI demos, recruiters in their 30s and 40s talking with candidates, banners with abstract icons and no readable text, Robi holding a stack of CV papers", sub: "Thị trường đang tìm ai, và tìm kỹ năng gì?" },
  { k: "table", title: "Tin tuyển dụng IT ở Việt Nam, quý 3/2025 (ITviec)", head: ["Chỉ số", "So với cùng kỳ 2024"], rows: [["Tổng số tin tuyển dụng IT", "+2,7%"], ["Tin liên quan Data / AI / ML", "+42,1%"], ["Tin yêu cầu Python", "+36,1%"], ["Tin yêu cầu tiếng Anh", "+52,9%"]], n: "Nguồn: ITviec, “Điểm tin thị trường tuyển dụng IT Quý 3-2025”. ITviec ghi rõ: đây là thay đổi số tin đăng, không phản ánh số vị trí đã tuyển được." },
  { k: "fact", text: "Theo CareerViet, nhu cầu tìm kỹ sư AI (học máy, xử lý ngôn ngữ, thị giác máy tính) năm 2025 tăng gấp đôi so với 2024 và gần 2,5 lần so với 2023; riêng vị trí quản lý AI tăng 5–6 lần.", n: "Nguồn: VnExpress, “Cơn khát nhân lực AI Việt”, 03/11/2025. VINASA dự báo nhu cầu nhân lực AI tăng khoảng 74% giai đoạn 2025–2030." },
  { k: "concept", title: "Dùng AI ≠ triển khai AI", big: "Nhiều doanh nghiệp đã thử AI, ít nơi đưa AI vào quy trình trọn vẹn.", ex: ["Số liệu", "Báo cáo Thực trạng ứng dụng AI tại Việt Nam 2025 của ITviec: 73% doanh nghiệp đã ứng dụng AI nhưng mới 14% triển khai toàn diện. Người biết biến “thử” thành “quy trình” đang được cần."] },
  { k: "split", img: "vl02-2", alt: "Bạn trẻ mới ra trường lo lắng xem tin tuyển dụng, người hướng dẫn ngồi cạnh", ep: "A Vietnamese fresh graduate woman about 22 sitting at a cafe table with a laptop showing many job listings, looking thoughtful, an experienced mentor woman in her early 40s beside her pointing at a notebook with a learning plan, warm afternoon light, Robi sitting on a stack of books", title: "Người mới vào nghề khó hơn", html: "<p class='big'>Ít tuyển người mới, không phải sa thải hàng loạt.</p><p>Nghiên cứu của Stanford (dữ liệu bảng lương Mỹ): việc làm của người <b>22–25 tuổi</b> trong các nghề chịu ảnh hưởng nhiều bởi AI tụt lại so với nhóm ít ảnh hưởng; người có kinh nghiệm thì không. Nghề mà AI <b>hỗ trợ</b> con người thì việc làm vẫn giữ hoặc tăng.</p>" },
  { k: "fact", text: "Bản cập nhật tháng 8/2026 của nghiên cứu Stanford: việc làm của nhóm 22–25 tuổi trong các nghề chịu ảnh hưởng nhiều nhất bởi AI thấp hơn khoảng 19% so với mức lẽ ra có nếu đi cùng nhịp nhóm ít ảnh hưởng (bản 11/2025 là 16%).", n: "Nguồn: Stanford Digital Economy Lab, Brynjolfsson, Chandar, Chen. Dữ liệu ở Mỹ; tác giả nói rõ đây là chỉ báo sớm, chưa phải kết luận nhân quả. Bài học cho Việt Nam: người mới phải có sản phẩm chứng minh năng lực." },
  { k: "cards", title: "Doanh nghiệp đang tìm gì?", items: [["Kỹ năng nền", "Python, SQL, dữ liệu, điện toán đám mây"], ["Tiếng Anh", "Đọc tài liệu, làm việc với đối tác nước ngoài"], ["Đưa AI vào việc thật", "Biến thử nghiệm thành quy trình, đo được hiệu quả"], ["Chuyên môn ngành", "Hiểu nghiệp vụ để biết AI nên làm gì"]] },
  { k: "try", q: "Tin tuyển dụng một vị trí tăng 50% trong năm. Kết luận nào chắc chắn đúng?", opts: ["Có nhiều bài đăng tuyển hơn", "Có thêm 50% người được nhận vào làm"], a: 0, why: "Số liệu chỉ đếm bài đăng. Một vị trí có thể đăng lại nhiều lần, nhiều tin không tuyển được ai." },
  { k: "myth", items: [["Lương AI cao nên ai học AI cũng có việc.", "Doanh nghiệp thiếu người <b>giỏi và có kinh nghiệm</b>; người mới, kỹ năng chung chung vẫn khó tìm việc."], ["Số liệu trên báo là sự thật tuyệt đối.", "Mỗi nguồn đo một thứ khác nhau (tin đăng, khảo sát, dự báo). Hãy đọc kỹ “đo cái gì, ở đâu, khi nào”."]] },
  { k: "act", title: "Thực hành", items: ["Lên một trang tuyển dụng, tìm 10 tin có chữ “AI” hoặc “dữ liệu” (Phiếu 2).", "Ghi cho mỗi tin: kỹ năng bắt buộc, kỹ năng ưu tiên, kinh nghiệm, mức lương (nếu có).", "Đếm kỹ năng xuất hiện nhiều nhất, so với bảng ITviec.", "Viết 3 câu: bạn đã có gì, còn thiếu gì."] },
  { k: "recap", items: ["Nhu cầu Data/AI/ML ở Việt Nam tăng mạnh trong 2025; Python, tiếng Anh tăng theo.", "73% doanh nghiệp đã dùng AI, 14% triển khai trọn vẹn: khoảng trống là cơ hội.", "Người mới vào nghề khó hơn: cần sản phẩm chứng minh năng lực.", "Đọc số liệu: đo cái gì, ở đâu, khi nào."] }
 ]
},
{
 p: 1, t: "Kỹ năng cần có và lộ trình tự học",
 g: "Biết nhóm kỹ năng tăng nhanh nhất đến 2030, tự đánh giá mình theo mô hình chữ T, và lập lộ trình tự học miễn phí có sản phẩm cụ thể.",
 pts: [
  "WEF 2025: ba kỹ năng tăng nhanh nhất là <b>AI và dữ liệu lớn</b>, <b>mạng và an ninh mạng</b>, <b>hiểu biết công nghệ</b>; song song là tư duy phân tích, khả năng thích nghi, lãnh đạo, hợp tác.",
  "Trung bình 39% kỹ năng hiện có của người lao động sẽ thay đổi hoặc lỗi thời giai đoạn 2025–2030: học liên tục là bắt buộc.",
  "Mô hình <b>chữ T</b>: một chuyên môn sâu (nét dọc) + hiểu biết rộng về AI, dữ liệu, giao tiếp (nét ngang).",
  "Học bằng <b>làm sản phẩm</b>: mỗi chặng học kết thúc bằng một thứ nhìn thấy được, để đưa vào hồ sơ năng lực."
 ],
 q: [
  ["Theo WEF, bao nhiêu % kỹ năng của người lao động sẽ thay đổi đến 2030?", ["Khoảng 39%", "100%", "Khoảng 5%"], 0, "WEF gọi đây là “độ bất ổn kỹ năng”, giảm so với 44% năm 2023."],
  ["Mô hình chữ T nghĩa là?", ["Một chuyên môn sâu cộng hiểu biết rộng", "Học thật nhiều chứng chỉ", "Chỉ học công nghệ"], 0, "Nét dọc là chiều sâu, nét ngang là chiều rộng."],
  ["Cách học hiệu quả nhất để đi xin việc?", ["Mỗi chặng học làm ra một sản phẩm cụ thể", "Xem thật nhiều video", "Chỉ thi lấy chứng chỉ"], 0, "Sản phẩm vừa củng cố kiến thức vừa là bằng chứng năng lực."]
 ],
 s: [
  { k: "cover", img: "vl03-1", alt: "Người trẻ tự học buổi tối với laptop và sổ kế hoạch", ep: "A Vietnamese man about 27 in a hoodie studying at night at a tidy home desk by a window with city lights, laptop showing an online course and a code notebook, a paper roadmap with milestones pinned on the wall, a cup of tea, Robi holding a small lamp", sub: "Không cần học hết. Cần học đúng thứ và làm ra sản phẩm." },
  { k: "table", title: "Kỹ năng tăng nhanh nhất đến 2030 (WEF 2025)", head: ["Nhóm", "Kỹ năng"], rows: [["Công nghệ", "AI và dữ liệu lớn · Mạng và an ninh mạng · Hiểu biết công nghệ"], ["Tư duy", "Tư duy sáng tạo · Tư duy phân tích"], ["Con người", "Khả năng thích nghi, linh hoạt · Lãnh đạo và tạo ảnh hưởng · Ham học hỏi"]], n: "Nguồn: WEF Future of Jobs 2025. Nhấn mạnh: kỹ năng con người vẫn nằm trong nhóm cốt lõi, không chỉ có công nghệ." },
  { k: "fact", text: "WEF ước tính trung bình 39% kỹ năng hiện có của người lao động sẽ thay đổi hoặc lỗi thời trong giai đoạn 2025–2030. 63% doanh nghiệp nói thiếu kỹ năng là rào cản lớn nhất khi chuyển đổi.", n: "Con số 39% giảm so với 44% (2023) và 57% (2020): một phần nhờ nhiều người đã được đào tạo lại." },
  { k: "concept", title: "Người chữ T", big: "Sâu một nghề (nét dọc) + rộng về AI, dữ liệu, giao tiếp (nét ngang).", ex: ["Ví dụ", "Một nhân viên kinh doanh (sâu: bán hàng) biết dùng AI phân tích khách hàng, đọc được bảng số liệu, viết email tiếng Anh. Người như vậy khó bị thay hơn cả chuyên gia AI không hiểu bán hàng."], n: "Cho học viên tự vẽ chữ T của mình: nét dọc ghi chuyên môn, nét ngang ghi 4–5 kỹ năng rộng, tô màu mức độ hiện có." },
  { k: "steps", title: "Lộ trình tự học 3 chặng (miễn phí)", items: [["Chặng 1 · Dùng AI giỏi", "Prompt, kiểm chứng, bảo mật dữ liệu (khóa PLT AIEdu cấp Người đi làm)"], ["Chặng 2 · Dữ liệu và code", "Excel/Sheets nâng cao, Python cơ bản trên Google Colab, Kaggle Learn"], ["Chặng 3 · Chuyên sâu", "Khóa AI Chuyên sâu, Microsoft AI for Beginners, dự án thật"], ["Sau mỗi chặng", "Một sản phẩm đưa lên hồ sơ năng lực"]], n: "Không cần đi hết 3 chặng. Người làm nghề khác chỉ cần chặng 1–2 là đủ tạo khác biệt; người muốn làm nghề AI đi cả 3." },
  { k: "split", img: "vl03-2", alt: "Nhóm học tập cuối tuần cùng làm dự án nhỏ", ep: "A weekend study group of four Vietnamese adults aged 20 to 40 around a shared table in a community library, one presenting a small dashboard on a laptop to the others, sticky notes with plans on a glass board, soft morning light, Robi cheering with tiny arms raised", title: "Học cùng người khác", html: "<p class='big'>Học một mình dễ bỏ cuộc.</p><p>Tìm 2–3 người cùng mục tiêu, hẹn mỗi tuần 1 buổi, mỗi người trình bày việc đã làm. Hỏi AI khi bí, nhưng <b>tự gõ lại và giải thích</b> được từng dòng.</p>" },
  { k: "try", q: "Bạn có 5 giờ mỗi tuần. Kế hoạch nào tốt hơn?", opts: ["Học Python 4 tuần, làm 1 công cụ tự động hóa việc của mình", "Xem lướt 10 khóa học khác nhau"], a: 0, why: "Ít mà sâu, có sản phẩm cuối. Xem lướt nhiều khóa tạo cảm giác đã học nhưng không để lại gì để chứng minh." },
  { k: "myth", items: [["Càng nhiều chứng chỉ càng dễ xin việc.", "Chứng chỉ giúp qua vòng lọc, nhưng nhà tuyển dụng hỏi “bạn đã làm được gì”."], ["Phải học xong lý thuyết mới làm dự án.", "Làm dự án nhỏ ngay từ tuần đầu, gặp chỗ không biết thì học chỗ đó."]] },
  { k: "act", title: "Thực hành", items: ["Vẽ chữ T của bạn, tô mức độ từng kỹ năng (Phiếu 3).", "So với kỹ năng đã đếm ở Phiếu 2, chọn 3 kỹ năng thiếu quan trọng nhất.", "Lập lộ trình 12 tuần: mỗi 4 tuần một sản phẩm.", "Nhờ AI góp ý lộ trình, nhưng tự quyết thứ tự ưu tiên."] },
  { k: "recap", items: ["Kỹ năng tăng nhanh: AI và dữ liệu, an ninh mạng, hiểu biết công nghệ, cùng tư duy và thích nghi.", "39% kỹ năng sẽ thay đổi đến 2030: học liên tục.", "Người chữ T: sâu một nghề, rộng về AI và dữ liệu.", "Mỗi chặng học = một sản phẩm."] }
 ]
},
{
 p: 2, t: "Hồ sơ năng lực và GitHub",
 g: "Xây hồ sơ năng lực (portfolio) gồm 3 sản phẩm, viết trang giới thiệu dự án rõ ràng, đưa lên GitHub, và giữ an toàn dữ liệu khi công khai.",
 pts: [
  "Hồ sơ năng lực là <b>bằng chứng</b>: thay vì “tôi biết Python”, bạn đưa link “công cụ tôi viết, rút ngắn 3 giờ xuống 20 phút”.",
  "Ba sản phẩm là đủ: một <b>tự động hóa</b> việc thật, một <b>phân tích dữ liệu</b>, một <b>ứng dụng AI nhỏ</b> (chatbot hỏi đáp tài liệu, phân loại văn bản…).",
  "Mỗi dự án cần trang giới thiệu (README) 5 phần: Vấn đề · Cách làm · Kết quả có số · Cách chạy · Bài học.",
  "<b>Không công khai</b> dữ liệu thật của nơi làm việc, của khách hàng, hay khóa API. Dùng dữ liệu công khai hoặc dữ liệu giả."
 ],
 q: [
  ["Hồ sơ năng lực tốt nhất cho người mới gồm?", ["Khoảng 3 sản phẩm có kết quả rõ", "Thật nhiều dự án làm dở", "Chỉ danh sách kỹ năng"], 0, "Ít mà chất, mỗi sản phẩm có vấn đề và kết quả đo được."],
  ["Phần nào thường thiếu nhất trong trang giới thiệu dự án?", ["Kết quả có con số", "Tên dự án", "Ngôn ngữ lập trình"], 0, "Nhà tuyển dụng muốn biết dự án cải thiện được gì."],
  ["Dữ liệu nào được đưa lên GitHub công khai?", ["Dữ liệu công khai hoặc dữ liệu giả", "Bảng khách hàng thật của công ty", "File chứa khóa API"], 0, "Công khai dữ liệu thật có thể vi phạm hợp đồng, luật bảo vệ dữ liệu cá nhân."]
 ],
 s: [
  { k: "cover", img: "vl04-1", alt: "Người trẻ trình bày hồ sơ năng lực trên màn hình lớn", ep: "A Vietnamese woman about 25 in smart casual clothes presenting her portfolio on a large wall screen showing three project cards with charts, a simple chatbot and an automation flow, two interviewers in their 30s and 40s nodding at a glass meeting table, Robi holding a small trophy, bright modern office", sub: "Đừng nói bạn biết gì. Cho người ta xem bạn đã làm được gì." },
  { k: "compare", title: "CV suông và hồ sơ có bằng chứng", a: ["CV suông", "“Thành thạo Python, Excel, AI. Làm việc nhóm tốt.” Ai cũng viết được câu này."], b: ["Có bằng chứng", "“Công cụ gộp báo cáo 3 chi nhánh bằng Python, rút từ 3 giờ xuống 20 phút. Mã nguồn + video demo: [link].” Người đọc kiểm chứng được ngay."] },
  { k: "cards", title: "Bộ 3 sản phẩm gợi ý", items: [["Tự động hóa", "Gộp file, đổi tên hàng loạt, nhắc hạn bằng Apps Script"], ["Phân tích dữ liệu", "Phân tích một bộ dữ liệu công khai, có biểu đồ và 3 kết luận"], ["Ứng dụng AI nhỏ", "Hỏi đáp tài liệu (RAG), phân loại bình luận, nhận diện ảnh"]], n: "Học viên đã học cấp Người đi làm hoặc Chuyên sâu có thể dùng lại các bài thực hành, làm lại với dữ liệu khác." },
  { k: "steps", title: "Trang giới thiệu dự án (README) 5 phần", items: [["Vấn đề", "Việc gì tốn thời gian, sai sót ra sao"], ["Cách làm", "Công cụ, các bước, AI hỗ trợ phần nào"], ["Kết quả", "Con số trước – sau, ảnh chụp màn hình"], ["Cách chạy", "Cài gì, chạy lệnh gì, dữ liệu mẫu ở đâu"], ["Bài học", "Khó khăn, cách giải, sẽ cải tiến gì"]] },
  { k: "code", lang: "README.md (mẫu)", fit: "wide small", code: "# Gộp báo cáo chi nhánh tự động\n\n## Vấn đề\nMỗi tuần gộp tay 3 file Excel mất khoảng 3 giờ, hay sót dòng.\n\n## Cách làm\nPython (pandas) trên Google Colab. AI gợi ý code,\ntôi tự kiểm tra từng bước bằng tổng SUM của Excel.\n\n## Kết quả\n- Thời gian: 3 giờ -> 20 phút mỗi tuần\n- Sai lệch tổng: 0 dòng sau 4 tuần chạy thử\n\n## Cách chạy\nMở notebook, tải 3 file mẫu trong thư mục data/, bấm Run all.\n\n## Bài học\nTên cột không thống nhất giữa các file -> thêm bước chuẩn hóa.", n: "Dữ liệu trong thư mục data/ phải là dữ liệu giả. Nhấn mạnh câu “AI gợi ý code, tôi tự kiểm tra”: trung thực và cho thấy năng lực kiểm soát." },
  { k: "split", img: "vl04-2", alt: "Màn hình GitHub với các kho mã và trang web cá nhân", ep: "Close-up over the shoulder of a Vietnamese young man about 23 at a laptop showing a code repository page with a project list and a green activity grid, a second monitor showing his simple personal portfolio website, a notebook with a README outline, Robi peeking from behind the monitor, cozy co-working space", title: "Đưa lên GitHub", html: "<p class='big'>Miễn phí, nhà tuyển dụng quen xem.</p><p>Tạo tài khoản, mỗi dự án một kho mã (repository) có README. Bật <b>GitHub Pages</b> để có trang hồ sơ năng lực miễn phí. Ghi lại tiến độ bằng các lần lưu (commit) đều đặn.</p>" },
  { k: "lights", title: "Cái gì được công khai?", items: [["g", "Xanh · Công khai được", "Code tự viết, dữ liệu công khai (Kaggle, cổng dữ liệu mở), dữ liệu giả tự tạo, ảnh chụp màn hình đã che thông tin."], ["y", "Vàng · Hỏi trước", "Dự án làm ở công ty hay cho khách: phải được đồng ý, thường chỉ mô tả cách làm, không đưa code, dữ liệu."], ["r", "Đỏ · Không bao giờ", "Dữ liệu khách hàng, số liệu nội bộ, mật khẩu, khóa API, tài liệu mật."]] },
  { k: "story", text: "Bạn Minh làm một chatbot hỏi đáp quy định nội bộ cho công ty, chạy rất tốt. Minh muốn đưa nguyên dự án, cả file quy định, lên GitHub để xin việc mới.", q: "Minh nên làm gì?", a: "Không đưa tài liệu nội bộ lên. Làm lại cùng cách đó với một bộ tài liệu công khai (ví dụ nội quy mẫu tự viết), rồi viết README mô tả: “Đã áp dụng cách này cho tài liệu nội bộ của nơi làm việc, giảm X% câu hỏi lặp lại”, không nêu tên, số liệu mật." },
  { k: "act", title: "Thực hành", items: ["Tạo tài khoản GitHub, tạo kho mã đầu tiên (Phiếu 4).", "Chọn 1 bài thực hành cũ, làm lại với dữ liệu công khai hoặc giả.", "Viết README đủ 5 phần, có con số kết quả.", "Bật GitHub Pages, gửi link cho bạn cùng lớp góp ý."] },
  { k: "recap", items: ["Hồ sơ năng lực = bằng chứng, không phải lời tự khen.", "3 sản phẩm: tự động hóa, phân tích dữ liệu, ứng dụng AI nhỏ.", "README 5 phần: vấn đề, cách làm, kết quả, cách chạy, bài học.", "Không công khai dữ liệu thật, mật khẩu, khóa API."] }
 ]
},
{
 p: 2, t: "CV và phỏng vấn trung thực cùng AI",
 g: "Dùng AI để viết CV rõ ràng, luyện phỏng vấn theo STAR, và giữ trung thực: không bịa kinh nghiệm, nói rõ phần nào có AI hỗ trợ.",
 pts: [
  "CV tốt: 1–2 trang, mỗi kinh nghiệm viết theo công thức <b>Động từ + việc + công cụ + kết quả có số</b>.",
  "Nhiều công ty lọc CV bằng phần mềm (ATS): dùng đúng từ khóa của tin tuyển dụng, bố cục đơn giản, tránh bảng và ảnh phức tạp.",
  "Trả lời phỏng vấn theo <b>STAR</b>: Tình huống – Nhiệm vụ – Hành động – Kết quả. AI có thể đóng vai người phỏng vấn để bạn luyện.",
  "<b>Trung thực</b>: AI giúp diễn đạt, không bịa thêm việc chưa làm. Bài kiểm tra tại nhà có dùng AI thì nói rõ; trong phỏng vấn trực tiếp chỉ dùng AI khi được phép."
 ],
 q: [
  ["Gạch đầu dòng kinh nghiệm nào tốt nhất?", ["Tự động hóa báo cáo tuần bằng Python, rút từ 3 giờ xuống 20 phút", "Có kinh nghiệm làm báo cáo", "Thành thạo nhiều công cụ"], 0, "Có động từ, việc, công cụ, kết quả có số."],
  ["STAR là viết tắt của?", ["Tình huống – Nhiệm vụ – Hành động – Kết quả", "Sao – Tên – Ảnh – Rèn luyện", "Số – Thời gian – Ai – Rủi ro"], 0, "Situation, Task, Action, Result."],
  ["Nhờ AI viết CV, điều gì KHÔNG được làm?", ["Để AI thêm kinh nghiệm bạn chưa có", "Nhờ AI sửa câu cho gọn", "Nhờ AI gợi ý từ khóa theo tin tuyển dụng"], 0, "Bịa kinh nghiệm sẽ lộ khi phỏng vấn hoặc khi làm việc, và là gian dối."]
 ],
 s: [
  { k: "cover", img: "vl05-1", alt: "Buổi phỏng vấn xin việc thân thiện trong văn phòng sáng", ep: "A friendly job interview in a bright modern meeting room, a Vietnamese woman candidate about 24 in a neat blouse answering confidently, two interviewers, a man about 45 and a woman about 35, listening with a printed CV and a tablet, glass walls with plants, Robi waiting outside the glass door giving a thumbs up", sub: "AI giúp bạn nói rõ hơn. Nó không được nói thay sự thật." },
  { k: "steps", title: "Công thức một dòng kinh nghiệm", items: [["Động từ", "Xây dựng, tự động hóa, phân tích, rút ngắn…"], ["Việc", "Làm gì, cho ai"], ["Công cụ", "Python, Sheets, Colab, chatbot…"], ["Kết quả có số", "Từ 3 giờ xuống 20 phút; 1.200 bình luận; 3 nguyên nhân"]], n: "Mở Phòng tập viết kinh nghiệm trên trang khóa học: dán câu, máy chấm 6 tiêu chí ngay." },
  { k: "compare", title: "Trước và sau khi chỉnh", a: ["Trước", "“Phụ trách báo cáo, biết dùng AI, chăm chỉ.”"], b: ["Sau", "“Tự động hóa báo cáo tuần cho nhóm 6 người bằng Python và Google Sheets, rút từ 3 giờ xuống 20 phút. Tôi viết phần xử lý, dùng AI gợi ý code và tự kiểm tra từng con số.”"] },
  { k: "concept", title: "Vượt vòng lọc tự động (ATS)", big: "Dùng đúng từ khóa của tin tuyển dụng, bố cục 1 cột đơn giản.", ex: ["Mẹo", "Dán tin tuyển dụng và CV vào chatbot, hỏi: “Kỹ năng nào trong tin này CV tôi chưa thể hiện? Chỉ gợi ý những gì tôi thật sự đã làm.” Xuất CV ra PDF có chữ chọn được, không phải ảnh chụp."] },
  { k: "table", title: "Trả lời phỏng vấn theo STAR", head: ["Bước", "Ví dụ"], rows: [["Tình huống", "Nhóm tôi mất 3 giờ mỗi tuần gộp báo cáo, hay sót dòng."], ["Nhiệm vụ", "Tôi được giao tìm cách làm nhanh và chính xác hơn."], ["Hành động", "Tôi học Python 4 tuần, viết công cụ gộp file, đối chiếu tổng với Excel."], ["Kết quả", "Còn 20 phút mỗi tuần, 4 tuần liền không sai dòng nào; nhóm dùng đến nay."]] },
  { k: "split", img: "vl05-2", alt: "Bạn trẻ luyện phỏng vấn với trợ lý AI trên laptop", ep: "A Vietnamese young man about 26 in a shirt practicing for a job interview at home, sitting upright facing a laptop where an AI assistant chat window plays the interviewer role, a printed list of questions with handwritten notes, phone recording on a small tripod, warm evening lamp light, Robi holding a stopwatch", title: "Luyện phỏng vấn với AI", html: "<p class='big'>Cho AI đóng vai người phỏng vấn khó tính.</p><p>Prompt mẫu: “Bạn là trưởng nhóm tuyển vị trí [TÊN VỊ TRÍ]. Hỏi tôi từng câu một, sau mỗi câu chấm theo STAR và chỉ ra chỗ mơ hồ.” Ghi âm lại câu trả lời của chính bạn để nghe lại.</p>" },
  { k: "lights", title: "Dùng AI khi xin việc: đâu là giới hạn?", items: [["g", "Được", "Sửa câu, gợi ý từ khóa, luyện phỏng vấn thử, tìm hiểu về công ty."], ["y", "Phải nói rõ", "Bài kiểm tra làm tại nhà có dùng AI hỗ trợ: ghi rõ phần nào, và bạn phải giải thích được mọi dòng."], ["r", "Không", "Bịa kinh nghiệm, bằng cấp; nhờ người khác hoặc AI trả lời thay trong buổi phỏng vấn trực tuyến; dùng ảnh, giọng giả."]] },
  { k: "try", q: "AI gợi ý thêm dòng “Quản lý nhóm 10 người” vào CV dù bạn chưa từng quản lý ai. Bạn làm gì?", opts: ["Xóa đi, chỉ giữ việc mình đã làm", "Giữ lại vì nghe ấn tượng"], a: 0, why: "Chỉ một câu hỏi tiếp “kể về lần bạn xử lý mâu thuẫn trong nhóm 10 người” là lộ. Gian dối trong hồ sơ còn có thể bị chấm dứt hợp đồng sau này." },
  { k: "act", title: "Thực hành", items: ["Viết 3 dòng kinh nghiệm theo công thức, chấm trong Phòng tập (Phiếu 5).", "Chọn 1 tin tuyển dụng ở Phiếu 2, nhờ AI chỉ ra kỹ năng CV chưa thể hiện.", "Viết 2 câu trả lời STAR, luyện với AI đóng vai người phỏng vấn.", "Ghi âm 1 câu trả lời, nghe lại, sửa chỗ dài dòng."], link: ["Vào Phòng tập", "./#phong-tap-prompt"] },
  { k: "recap", items: ["Mỗi dòng kinh nghiệm: động từ + việc + công cụ + kết quả có số.", "Vượt vòng lọc tự động: từ khóa đúng, bố cục đơn giản.", "Phỏng vấn theo STAR, luyện với AI.", "AI giúp diễn đạt, không bịa; dùng AI ở đâu thì nói rõ."] }
 ]
},
{
 p: 3, t: "Làm tự do và kinh doanh nhỏ với AI",
 g: "Nhận ra các dịch vụ có thể làm tự do nhờ AI, tính giá đúng, làm hợp đồng rõ ràng, và tôn trọng bản quyền, quy định của khách hàng.",
 pts: [
  "AI giúp một người làm được việc trước đây cần cả nhóm: viết nội dung, thiết kế cơ bản, dựng video ngắn, tự động hóa bảng tính, làm chatbot hỏi đáp cho cửa hàng nhỏ.",
  "Bán <b>kết quả</b>, không bán “dùng AI”: khách trả tiền cho thời gian tiết kiệm, doanh số tăng, công việc gọn hơn.",
  "Tính giá = giờ làm × đơn giá giờ + chi phí công cụ + dự phòng sửa. Đừng bán rẻ chỉ vì “AI làm nhanh”.",
  "Hợp đồng nêu rõ phạm vi, số lần sửa, quyền sở hữu sản phẩm, việc có dùng AI hay không. Tự khai và nộp thuế thu nhập theo quy định."
 ],
 q: [
  ["Khách hàng thật sự trả tiền cho điều gì?", ["Kết quả: tiết kiệm thời gian, tăng doanh số", "Việc bạn dùng AI", "Số giờ bạn ngồi máy"], 0, "Nói về giá trị tạo ra, AI chỉ là công cụ."],
  ["20 giờ × 150.000 đ + 500.000 đ công cụ, cộng 20% dự phòng sửa. Báo giá?", ["4.200.000 đ", "3.500.000 đ", "3.000.000 đ"], 0, "(3.000.000 + 500.000) × 1,2 = 4.200.000 đ."],
  ["Điều nào nên có trong hợp đồng làm tự do?", ["Phạm vi việc, số lần sửa, quyền sở hữu sản phẩm", "Chỉ cần số tiền", "Không cần hợp đồng nếu quen biết"], 0, "Rõ ràng từ đầu tránh tranh chấp về sau."]
 ],
 s: [
  { k: "cover", img: "vl06-1", alt: "Người làm tự do làm việc tại quán cà phê với laptop và máy ảnh", ep: "A Vietnamese freelancer woman about 30 working at a bright cafe corner with a laptop showing a client project board, a small camera and a tablet with a design draft beside her, a video call with a small shop owner in his 40s on screen, Robi organizing tiny invoice cards", sub: "AI biến một người thành một xưởng nhỏ, nếu làm ăn đàng hoàng." },
  { k: "cards", title: "Dịch vụ có thể làm tự do nhờ AI", items: [["Nội dung", "Bài đăng, mô tả sản phẩm, kịch bản video ngắn"], ["Thiết kế cơ bản", "Ảnh sản phẩm, banner, thực đơn"], ["Video ngắn", "Dựng, phụ đề, cắt clip"], ["Tự động hóa", "Bảng tính, nhắc hạn, gộp báo cáo"], ["Chatbot nhỏ", "Hỏi đáp giờ mở cửa, giá, chính sách cho cửa hàng"], ["Dữ liệu", "Làm sạch, phân tích, vẽ biểu đồ cho chủ cửa hàng"]], n: "Gợi ý học viên chọn dịch vụ gần với chuyên môn sẵn có, không chạy theo “nghề hot”." },
  { k: "concept", title: "Bán kết quả, không bán “AI”", big: "Khách không mua công cụ. Khách mua việc được giải quyết.", ex: ["Ví dụ chào hàng", "Không nói: “Tôi làm chatbot AI.” Nói: “Cửa hàng anh mỗi ngày trả lời khoảng 40 tin hỏi giá và giờ mở cửa. Tôi làm trợ lý trả lời tự động những câu đó, anh chỉ còn xử lý đơn.”"] },
  { k: "table", title: "Tính giá một gói việc", head: ["Khoản", "Ví dụ"], rows: [["Giờ làm ước tính", "20 giờ"], ["Đơn giá giờ", "150.000 đ"], ["Tiền công", "20 × 150.000 = 3.000.000 đ"], ["Chi phí công cụ", "500.000 đ"], ["Dự phòng sửa (20%)", "(3.000.000 + 500.000) × 20% = 700.000 đ"], ["Báo giá", "4.200.000 đ"]], n: "Đơn giá giờ là ví dụ để tính, không phải giá thị trường. Học viên tự tra mức giá phổ biến của dịch vụ mình chọn." },
  { k: "steps", title: "Hợp đồng làm tự do: 6 điều cần ghi", items: [["Phạm vi", "Làm gì, không làm gì"], ["Thời hạn", "Các mốc giao bản nháp, bản cuối"], ["Số lần sửa", "Ví dụ 2 lần; sửa thêm tính phí"], ["Thanh toán", "Đặt cọc, đợt cuối, hình thức"], ["Quyền sở hữu", "Khi nào sản phẩm thuộc về khách"], ["Dùng AI", "Có dùng AI không, khách có quy định gì về AI không"]] },
  { k: "split", img: "vl06-2", alt: "Chủ cửa hàng nhỏ và người làm tự do cùng xem bản thiết kế", ep: "A Vietnamese small bakery owner woman in her late 40s and a young freelance designer man about 26 standing at the shop counter reviewing product photo drafts on a tablet, shelves of bread and cakes behind, warm morning light through the shop window, Robi holding a tiny contract scroll", title: "Bản quyền và trách nhiệm", html: "<p class='big'>Sản phẩm giao khách phải dùng được an toàn.</p><p>Không dùng ảnh, nhạc, nhân vật, logo của người khác. Đọc điều khoản của công cụ AI về quyền dùng thương mại. Nội dung do AI tạo cho mạng xã hội cần gắn nhãn theo quy định của nền tảng.</p>" },
  { k: "try", q: "Khách nói: “AI làm nhanh mà, giảm giá còn một nửa đi.” Trả lời nào tốt hơn?", opts: ["Giải thích giá dựa trên kết quả và phần việc kiểm tra, chỉnh sửa", "Đồng ý giảm một nửa cho được việc"], a: 0, why: "Bạn chịu trách nhiệm chất lượng: kiểm tra, sửa, bảo hành. Có thể đề nghị gói nhỏ hơn với giá thấp hơn thay vì hạ giá cùng phạm vi." },
  { k: "myth", items: [["Làm tự do với AI là thu nhập thụ động.", "Vẫn phải tìm khách, trao đổi, sửa bài, giữ chất lượng: đó là kinh doanh thật."], ["Thu nhập làm tự do không phải khai thuế.", "Thu nhập từ làm tự do vẫn thuộc diện chịu thuế thu nhập cá nhân; tìm hiểu quy định hiện hành hoặc hỏi cơ quan thuế."]] },
  { k: "act", title: "Thực hành", items: ["Chọn 1 dịch vụ hợp chuyên môn, viết lời chào hàng theo kiểu “bán kết quả” (Phiếu 6).", "Tính báo giá cho một gói việc mẫu theo bảng 6 dòng.", "Soạn khung hợp đồng 6 điều, nhờ AI rà chỗ thiếu.", "Làm thử 1 sản phẩm mẫu đưa vào hồ sơ năng lực."] },
  { k: "recap", items: ["AI giúp một người làm được việc của cả nhóm nhỏ.", "Bán kết quả, không bán công cụ.", "Giá = giờ × đơn giá + công cụ + dự phòng sửa.", "Hợp đồng rõ 6 điều; tôn trọng bản quyền; khai thuế theo quy định."] }
 ]
},
{
 p: 3, t: "An toàn nghề nghiệp: lừa đảo việc làm và đạo đức",
 g: "Nhận diện bẫy tuyển dụng, đặc biệt “việc nhẹ lương cao”, xác minh nhà tuyển dụng, và giữ đạo đức nghề nghiệp khi dùng AI ở nơi làm việc.",
 pts: [
  "Bẫy phổ biến: tuyển cộng tác viên “làm nhiệm vụ” (thả tim, đánh giá sản phẩm, đặt đơn ảo) rồi bắt nạp tiền; thu phí hồ sơ; mạo danh doanh nghiệp lớn; dụ ra nước ngoài làm việc.",
  "Nguyên tắc <b>3 không</b> khi tìm việc online: không tin ngay – không đặt cọc – không cung cấp thông tin cá nhân.",
  "<b>Không bán, cho thuê tài khoản ngân hàng</b>: hành vi này có thể bị xử lý hình sự vì tiếp tay cho lừa đảo, rửa tiền.",
  "Khi đã đi làm: không đưa dữ liệu của nơi làm việc vào công cụ AI chưa được phép, minh bạch phần việc có AI hỗ trợ, tuân thủ quy định nội bộ và pháp luật về AI."
 ],
 q: [
  ["Nguyên tắc “3 không” khi tìm việc online là?", ["Không tin ngay, không đặt cọc, không cung cấp thông tin cá nhân", "Không học, không làm, không nghỉ", "Không email, không điện thoại, không gặp mặt"], 0, "Khuyến cáo của cơ quan chức năng khi gặp lời mời việc làm online."],
  ["Lời mời cho thuê tài khoản ngân hàng 3 triệu/tháng nguy hiểm vì?", ["Có thể bị xử lý hình sự vì tiếp tay lừa đảo, rửa tiền", "Chỉ vì lương thấp", "Không nguy hiểm gì"], 0, "Tài khoản của bạn trở thành công cụ nhận tiền lừa đảo."],
  ["Cách xác minh một công ty tuyển dụng?", ["Tra mã số thuế, trang web chính thức, gọi số tổng đài công khai", "Tin vào logo trong tin nhắn", "Hỏi chính người nhắn tin"], 0, "Kiểm tra qua kênh độc lập, không qua kênh kẻ gian cung cấp."]
 ],
 s: [
  { k: "cover", img: "vl07-1", alt: "Người trẻ cảnh giác trước tin nhắn tuyển dụng đáng ngờ trên điện thoại", ep: "A Vietnamese young woman about 21 sitting on a bed in a small rented room holding a smartphone showing a suspicious chat message with money bag emojis, her expression cautious, a translucent red warning shield floating above the phone, Robi standing on the pillow raising a stop sign, cool evening light", sub: "Việc nhẹ lương cao thường là cái bẫy nặng nhất." },
  { k: "cards", title: "Bốn kiểu bẫy tuyển dụng phổ biến", items: [["Làm nhiệm vụ online", "Thả tim, đánh giá sản phẩm, đặt đơn ảo; lần đầu trả hoa hồng, sau bắt nạp tiền “gỡ lỗi”"], ["Thu phí trước", "Phí hồ sơ, đồng phục, đào tạo trước khi nhận việc"], ["Mạo danh", "Dùng tên, logo doanh nghiệp lớn, nhắn qua Zalo, Viber"], ["Dụ ra nước ngoài", "Lương cao, “chỉ ngồi máy tính”, lo vé máy bay"]], n: "Các kiểu này được Công an nhiều địa phương cảnh báo liên tục trong 2025; có nạn nhân mất từ vài trăm triệu đến hàng tỷ đồng." },
  { k: "fact", text: "Đầu tháng 1/2025, một người dân ở Cẩm Phả (Quảng Ninh) bị chiếm đoạt 1,7 tỷ đồng khi làm “cộng tác viên online tại nhà” với nhiệm vụ tăng tương tác cho một sàn thương mại điện tử.", n: "Nguồn: Báo Hà Tĩnh, bài “Cảnh giác bẫy việc nhẹ, lương cao dịp cuối năm”. Kịch bản quen thuộc: trả hoa hồng nhỏ lúc đầu để tạo lòng tin, sau đó báo lỗi và bắt nạp tiền để “gỡ”." },
  { k: "steps", title: "Xác minh nhà tuyển dụng trong 5 phút", items: [["Tra mã số thuế", "Trên cổng tra cứu của cơ quan thuế: tên, địa chỉ, tình trạng hoạt động"], ["Trang chính thức", "Tìm tin tuyển dụng trên web, trang tuyển dụng của chính công ty"], ["Gọi tổng đài", "Dùng số công khai trên web, không dùng số trong tin nhắn"], ["Hỏi cộng đồng", "Tìm đánh giá của nhân viên cũ, nhóm cảnh báo lừa đảo"], ["Gặp trực tiếp", "Phỏng vấn tại văn phòng hoặc qua kênh chính thức"]] },
  { k: "story", text: "Lan nhận tin Zalo: “Chị bên phòng nhân sự của một tập đoàn lớn. Em được chọn làm cộng tác viên online, mỗi ngày 300–500 nghìn. Gửi chị ảnh CCCD hai mặt và số tài khoản để chị làm hợp đồng nhé.”", q: "Lan nên làm gì?", a: "Không gửi gì. Tìm số tổng đài trên trang chính thức của tập đoàn, gọi hỏi có đợt tuyển này không. Chặn và báo cáo tài khoản nếu là mạo danh. Doanh nghiệp đàng hoàng không tuyển dụng qua tin nhắn lạ, không xin giấy tờ trước khi có thư mời chính thức." },
  { k: "split", img: "vl07-2", alt: "Nhân viên văn phòng cân nhắc trước khi dán tài liệu vào chatbot", ep: "A Vietnamese office worker man in his mid 30s at a modern desk pausing before pasting a document into an AI chatbot window, a translucent traffic light hologram beside the screen showing yellow, a company policy booklet open on the desk, colleagues working in the background, Robi holding a padlock, bright daylight", title: "Đạo đức khi đã có việc", html: "<p class='big'>Dữ liệu của nơi làm việc không phải của bạn.</p><p>Chỉ dùng công cụ AI được phép, với loại dữ liệu được phép. Nói rõ phần việc có AI hỗ trợ. Luật Trí tuệ nhân tạo của Việt Nam có hiệu lực từ 01/3/2026: tìm hiểu quy định áp dụng cho công việc của bạn.</p>" },
  { k: "try", q: "Sau 2 ngày “làm nhiệm vụ” bạn được trả 150 nghìn hoa hồng. Nay họ báo “lỗi hệ thống”, cần nạp 5 triệu để rút tiền. Làm gì?", opts: ["Dừng lại, không nạp, lưu bằng chứng và trình báo công an", "Nạp thêm để lấy lại tiền đã bỏ ra"], a: 0, why: "Khoản hoa hồng nhỏ ban đầu là mồi. Nạp thêm chỉ mất thêm. Lưu tin nhắn, số tài khoản nhận tiền và trình báo cơ quan công an nơi gần nhất." },
  { k: "myth", items: [["Chỉ người lớn tuổi, ít hiểu công nghệ mới bị lừa.", "Sinh viên, người trẻ tìm việc làm thêm là nhóm bị nhắm nhiều nhất."], ["Có hợp đồng, có logo là công ty thật.", "Logo, hợp đồng, con dấu đều làm giả được. Xác minh qua kênh độc lập."], ["Cho mượn tài khoản ngân hàng thì không sao, mình đâu lừa ai.", "Tài khoản của bạn nhận tiền lừa đảo: bạn có thể bị điều tra, xử lý."]] },
  { k: "act", title: "Thực hành", items: ["Chơi trò “Tin tuyển dụng: thật hay bẫy?” trên trang khóa học.", "Tìm 1 tin tuyển dụng thật, làm đủ 5 bước xác minh (Phiếu 7).", "Viết lời nhắn cảnh báo bẫy việc làm cho em, cháu đang tìm việc làm thêm.", "Hỏi nơi làm việc (hoặc tìm quy định của trường): được dùng AI nào, với dữ liệu nào?"], link: ["Chơi trò chơi", "./#tro-choi"] },
  { k: "recap", items: ["Bẫy phổ biến: làm nhiệm vụ online, thu phí trước, mạo danh, dụ ra nước ngoài.", "3 không: không tin ngay, không đặt cọc, không đưa thông tin cá nhân.", "Không bán, cho thuê tài khoản ngân hàng.", "Đi làm: chỉ dùng AI được phép, minh bạch, giữ bí mật nơi làm việc."] }
 ]
},
{
 p: 3, t: "Kế hoạch 90 ngày và tổng kết",
 g: "Lập kế hoạch 90 ngày có mục tiêu đo được, có sản phẩm từng tháng, có mạng lưới hỗ trợ, và trình bày kế hoạch trước lớp.",
 pts: [
  "Kế hoạch 90 ngày chia 3 chặng: <b>30 ngày nền tảng</b> (học, sửa CV), <b>60 ngày sản phẩm</b> (hoàn thành 2–3 dự án), <b>90 ngày ra thị trường</b> (ứng tuyển, nhận khách đầu tiên).",
  "Mục tiêu viết theo kiểu <b>đo được</b>: không “giỏi Python”, mà “hoàn thành 1 công cụ gộp file, đưa lên GitHub trước ngày 30”.",
  "Mạng lưới: người hướng dẫn, nhóm học, cộng đồng nghề. Giúp người khác cũng là cách được biết đến.",
  "Mỗi tuần 15 phút tự xem lại: đã làm gì, vướng gì, tuần sau làm gì. Kế hoạch được phép sửa, chỉ không được bỏ."
 ],
 q: [
  ["Mục tiêu nào viết tốt nhất?", ["Đưa công cụ gộp file lên GitHub trước ngày 30", "Giỏi Python", "Cố gắng học AI"], 0, "Có sản phẩm cụ thể và hạn chót: đo được."],
  ["Chặng 60 ngày tập trung vào?", ["Hoàn thành 2–3 sản phẩm cho hồ sơ năng lực", "Chỉ xem video", "Nghỉ ngơi"], 0, "Sản phẩm là bằng chứng để chặng 90 ngày ra thị trường."],
  ["Khi kế hoạch bị chậm, nên?", ["Xem lại hằng tuần, điều chỉnh, không bỏ", "Bỏ hẳn", "Lập kế hoạch mới mỗi ngày"], 0, "Kế hoạch là công cụ, được phép sửa."]
 ],
 s: [
  { k: "cover", img: "vl08-1", alt: "Nhóm học viên dán kế hoạch 90 ngày lên tường", ep: "A diverse group of six Vietnamese adults aged 18 to 45 in a bright community classroom sticking colorful 90-day plan cards on a long wall calendar divided into three big sections, one woman in her 40s and one young man about 19 high-fiving, morning sunlight, Robi on a ladder placing a star on day 90", sub: "90 ngày đủ để thay đổi hướng đi, nếu bắt đầu từ hôm nay." },
  { k: "timeline", title: "Ba chặng 90 ngày", items: [["Ngày 1–30", "Nền tảng: học kỹ năng còn thiếu, sửa CV, dựng GitHub"], ["Ngày 31–60", "Sản phẩm: hoàn thành 2–3 dự án có README và con số"], ["Ngày 61–90", "Ra thị trường: ứng tuyển 10–20 nơi phù hợp, hoặc nhận khách làm tự do đầu tiên"]] },
  { k: "compare", title: "Mục tiêu mơ hồ và mục tiêu đo được", a: ["Mơ hồ", "“Học AI cho giỏi.” “Kiếm việc tốt hơn.” Không biết khi nào là xong."], b: ["Đo được", "“Ngày 30: công cụ gộp file trên GitHub.” “Ngày 75: gửi 15 hồ sơ, có ít nhất 2 lời mời phỏng vấn.”"] },
  { k: "table", title: "Mẫu bảng theo dõi hằng tuần", head: ["Tuần", "Việc đã làm", "Vướng gì", "Tuần sau"], rows: [["1", "Học xong Python cơ bản, chương 1–3", "Chưa quen đọc lỗi", "Làm bài gộp 2 file"], ["2", "Gộp được 2 file, chưa đúng tổng", "Tên cột lệch", "Thêm bước chuẩn hóa cột"], ["3", "Công cụ chạy đúng, viết README", "Chưa có ảnh demo", "Quay video 1 phút, đưa lên GitHub"]], n: "15 phút mỗi chủ nhật. Có thể nhờ AI đọc bảng và góp ý, nhưng tự quyết việc tuần sau." },
  { k: "cards", title: "Mạng lưới hỗ trợ", items: [["Người hướng dẫn", "Một người đi trước, gặp 1 lần/tháng"], ["Nhóm học", "2–3 người cùng mục tiêu, gặp hằng tuần"], ["Cộng đồng nghề", "Nhóm, diễn đàn, sự kiện chuyên môn"], ["Chia sẻ lại", "Viết bài, hướng dẫn người mới: được biết đến"]] },
  { k: "split", img: "vl08-2", alt: "Học viên trình bày kế hoạch 90 ngày trước lớp", ep: "A Vietnamese man about 38 changing careers, in a neat polo shirt, presenting his 90-day plan on a projector screen with three colored phases to a small class of adults of mixed ages, a female instructor in her 50s smiling at the side, notebooks and laptops on desks, Robi clapping in the front row, bright training room", title: "Trình bày kế hoạch", html: "<p class='big'>Nói ra trước người khác thì dễ làm hơn.</p><p>Mỗi người 3 phút: mục tiêu ngày 90, 3 sản phẩm, rủi ro lớn nhất và cách xử lý, người sẽ hỏi thăm tiến độ của bạn.</p>" },
  { k: "try", q: "Đến ngày 45 bạn mới xong 1 sản phẩm thay vì 2. Làm gì?", opts: ["Thu nhỏ sản phẩm thứ 2, dời mốc 2 tuần, giữ hướng đi", "Bỏ kế hoạch vì đã trễ"], a: 0, why: "Trễ là bình thường. Điều chỉnh phạm vi và thời gian, quan trọng là tiếp tục có sản phẩm." },
  { k: "quote", label: "Lời kết khóa học", text: "AI thay đổi công việc mỗi năm. Thứ giữ bạn ở lại thị trường là thói quen học, làm ra sản phẩm và giữ chữ tín." },
  { k: "act", title: "Thực hành", items: ["Viết kế hoạch 90 ngày theo mẫu (Phiếu 8).", "Viết 3 mục tiêu đo được, mỗi chặng 1 mục tiêu.", "Ghi tên 1 người hướng dẫn và 1 nhóm học bạn sẽ tham gia.", "Trình bày 3 phút trước lớp; đặt lịch tự xem lại vào chủ nhật đầu tiên."] },
  { k: "recap", items: ["90 ngày: nền tảng → sản phẩm → ra thị trường.", "Mục tiêu đo được: có sản phẩm, có hạn chót.", "Mạng lưới: người hướng dẫn, nhóm học, cộng đồng.", "15 phút xem lại mỗi tuần; sửa kế hoạch, không bỏ."] }
 ]
}
]
};
})();
