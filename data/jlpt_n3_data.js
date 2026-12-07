(function (root, factory) {
  const data = factory();
  if (typeof module !== 'undefined' && module.exports) module.exports = data;
  if (root) root.JLPT_N3_DATA = data;
})(typeof globalThis !== 'undefined' ? globalThis : this, function () {
  'use strict';
  const C = typeof module !== 'undefined' && module.exports ? require('./dual_contract.js') : globalThis.DualGoalContract;
  const T = C.N3_TOPICS;

  const rows = [
    [0, '応募する', 'おうぼする', 'oubo suru', 'ỨNG MỘ', 'nộp đơn, ứng tuyển', 'Trang trọng hơn 申し込む của N4, chuyên dùng cho tuyển dụng/cuộc thi và đi với trợ từ 「に応募する」.', '求人に応募する前に、必要な資格を確認しました。', 'きゅうじんにおうぼするまえに、ひつようなしかくをかくにんしました。', 'Trước khi ứng tuyển vào vị trí tuyển dụng, tôi đã kiểm tra các bằng cấp cần thiết.', true],
    [0, '採用する', 'さいようする', 'saiyou suru', 'THẢI DỤNG', 'tuyển dụng, nhận vào làm', 'Dùng ở phía công ty chọn người (人を採用する); nếu người lao động được nhận thì chia bị động 「採用される」.', 'その会社は経験よりも意欲を重視して人を採用します。', 'そのかいしゃはけいけんよりもいよくをじゅうししてひとをさいようします。', 'Công ty đó coi trọng nhiệt huyết hơn kinh nghiệm khi tuyển người.', true],
    [0, '勤務する', 'きんむする', 'kinmu suru', 'CẦN VỤ', 'làm việc, công tác', 'Đi với trợ từ 「に勤務する」 chỉ nơi công tác chính thức, sắc thái trang trọng hơn 働く ở N4.', '姉は駅の近くにある病院に勤務しています。', 'あねはえきのちかくにあるびょういんにきんむしています。', 'Chị tôi đang công tác tại bệnh viện gần nhà ga.', true],
    [0, '給料', 'きゅうりょう', 'kyuuryou', 'CẤP LIỆU', 'tiền lương', 'Hay đi với 給料をもらう / 給料が上がる; chú ý cả hai chữ Hán đều có trường âm 「う」.', '今の給料だけでは、毎月貯金するのが難しいです。', 'いまのきゅうりょうだけでは、まいつきちょきんするのがむずかしいです。', 'Chỉ với mức lương hiện tại thì mỗi tháng tiết kiệm tiền khá khó.', true],
    [0, '残業', 'ざんぎょう', 'zangyou', 'TÀN NGHIỆP', 'làm thêm giờ (tăng ca)', 'Kết hợp 残業する / 残業がある; thêm 代 thành 残業代 (tiền lương làm thêm giờ).', '締め切りが近いので、今日は少し残業する予定です。', 'しめきりがちかいので、きょうはすこしざんぎょうするよていです。', 'Vì gần đến hạn chót nên hôm nay tôi dự định làm thêm một chút.', true],
    [0, '経験', 'けいけん', 'keiken', 'KINH NGHIỆM', 'kinh nghiệm', 'Cụm tủ N3 là 経験を積む (tích lũy kinh nghiệm) hoặc 経験がある; 経 có trường âm けい, 験 không có trường âm.', '海外で働いた経験は、今の仕事に役立っています。', 'かいがいではたらいたけいけんは、いまのしごとにやくだっています。', 'Kinh nghiệm làm việc ở nước ngoài đang hữu ích cho công việc hiện tại.', false],
    [0, '責任', 'せきにん', 'sekinin', 'TRÁCH NHIỆM', 'trách nhiệm', 'Đi với 責任を持つ (có trách nhiệm) hoặc 責任を取る (chịu trách nhiệm hậu quả); 責 đọc là せき không có âm ngắt.', 'この仕事を引き受けた以上、最後まで責任を持ちます。', 'このしごとをひきうけたいじょう、さいごまでせきにんをもちます。', 'Một khi đã nhận công việc này, tôi sẽ chịu trách nhiệm đến cùng.', false],
    [0, '退職する', 'たいしょくする', 'taishoku suru', 'THOÁI CHỨC', 'nghỉ việc, thôi việc', 'Đi với 「会社を退職する」 (dùng を khi rời khỏi tổ chức); phân biệt với 転職する là chuyển sang công việc khác.', '父は来年の三月に会社を退職することにしました。', 'ちちはらいねんのさんがつにかいしゃをたいしょくすることにしました。', 'Bố tôi đã quyết định nghỉ công ty vào tháng Ba năm sau.', false],

    [1, '誘う', 'さそう', 'sasou', 'DỤ', 'rủ, mời đi cùng', 'Đi với 「人をイベントに誘う」; cụm N3 rất hay gặp là 誘いに乗る (nhận lời rủ) và 誘いを断る (từ chối lời rủ).', '友達を映画に誘ったが、予定があると言われました。', 'ともだちをえいがにさそったが、よていがあるといわれました。', 'Tôi rủ bạn đi xem phim nhưng được trả lời rằng bạn ấy có kế hoạch rồi.', true],
    [1, '断る', 'ことわる', 'kotowaru', 'ĐOẠN', 'từ chối, xin phép trước', 'Đọc âm KUN là 「ことわる」 (không đọc âm ON だん khi đứng với る); đi với 誘いを断る / 申し出を断る.', '急なお願いでしたが、理由を説明して丁寧に断りました。', 'きゅうなおねがいでしたが、りゆうをせつめいしてていねいにことわりました。', 'Đó là lời nhờ đột xuất, nhưng tôi đã giải thích lý do và từ chối lịch sự.', true],
    [1, '伝える', 'つたえる', 'tsutaeru', 'TRUYỀN', 'truyền đạt, nhắn lại', 'Tha động từ (内容を人に伝える); phân biệt với tự động từ 伝わる (thông tin/cảm xúc tự truyền tới, đi với が).', '会議の変更を、出席する人全員に伝えてください。', 'かいぎのへんこうを、しゅっせきするひとぜんいんにつたえてください。', 'Hãy báo thay đổi cuộc họp cho tất cả những người sẽ tham dự.', true],
    [1, '相談する', 'そうだんする', 'soudan suru', 'TƯƠNG ĐÀM', 'bàn bạc, hỏi xin lời khuyên', 'Người mình hỏi ý kiến đi với 「に」 (先生に相談する), còn vấn đề đem ra bàn đi với 「について / を」.', '進学について、先生に相談してから決めるつもりです。', 'しんがくについて、せんせいにそうだんしてからきめるつもりです。', 'Tôi định hỏi ý kiến giáo viên về việc học lên rồi mới quyết định.', true],
    [1, '感情', 'かんじょう', 'kanjou', 'CẢM TÌNH', 'cảm xúc, tình cảm', 'Hay đi với 感情を表す (bộc lộ cảm xúc) và 感情を抑える (kìm nén cảm xúc); chữ 情 có trường âm じょう.', '彼は感情を表に出さないので、考えが分かりにくいです。', 'かれはかんじょうをおもてにださないので、かんがえがわかりにくいです。', 'Anh ấy không bộc lộ cảm xúc nên khó hiểu được suy nghĩ của anh ấy.', false],
    [1, '悩む', 'なやむ', 'nayamu', 'NÃO', 'trăn trở, băn khoăn', 'Vấn đề gây đau đầu đi với 「に悩む」 hoặc 「で悩む」 (không dùng を悩む trong câu chuẩn JLPT).', '妹は進学するか就職するかで、長い間悩んでいました。', 'いもうとはしんがくするかしゅうしょくするかで、ながいあいだなやんでいました。', 'Em gái tôi đã băn khoăn trong thời gian dài về việc học tiếp hay đi làm.', false],
    [1, '誤解', 'ごかい', 'gokai', 'NGỘ GIẢI', 'hiểu lầm', 'Nhớ bộ đôi 誤解を招く (gây hiểu lầm) và 誤解を解く (hóa giải hiểu lầm); chữ 誤 đọc ngắn là ご (không có trường âm).', '短い返事だけを送ると、相手に誤解されることがあります。', 'みじかいへんじだけをおくると、あいてにごかいされることがあります。', 'Nếu chỉ gửi câu trả lời ngắn, đôi khi đối phương có thể hiểu lầm.', false],
    [1, '尊敬する', 'そんけいする', 'sonkei suru', 'TÔN KÍNH', 'tôn trọng, kính trọng', 'Đi với 「人を尊敬する」; chữ 敬 có trường âm けい (Hán Việt vần -inh thường chuyển thành -ei).', '私は失敗しても努力を続ける母を尊敬しています。', 'わたしはしっぱいしてもどりょくをつづけるははをそんけいしています。', 'Tôi kính trọng mẹ, người vẫn tiếp tục nỗ lực dù gặp thất bại.', false],

    [2, '片付ける', 'かたづける', 'katazukeru', 'PHIẾN PHÓ', 'dọn dẹp, sắp xếp gọn', 'Tha động từ đi với を (部屋を片付ける), chú ý biến âm là 「づ」 chứ không phải 「ず」; tự động từ là 片付く.', '食事のあとで、みんなでテーブルを片付けました。', 'しょくじのあとで、みんなでてーぶるをかたづけました。', 'Sau bữa ăn, mọi người cùng nhau dọn dẹp bàn.', true],
    [2, '沸かす', 'わかす', 'wakasu', 'PHÍ', 'đun sôi (nước)', 'Đuôi ～す 100% là tha động từ (お湯を沸かす = đun nước); đối ứng tự động từ お湯が沸く (nước sôi).', '出かける前に、お茶を飲むためのお湯を沸かしました。', 'でかけるまえに、おちゃをのむためのおゆをわかしました。', 'Trước khi ra ngoài, tôi đã đun nước nóng để uống trà.', true],
    [2, '濡れる', 'ぬれる', 'nureru', 'NHU', 'bị ướt', 'Tự động từ đi với が/に (雨に濡れる / 服が濡れる); muốn nói làm ướt vật gì dùng tha động từ 濡らす.', '傘を持たずに出たので、服がすっかり濡れてしまいました。', 'かさをもたずにでたので、ふくがすっかりぬれてしまいました。', 'Vì ra ngoài mà không mang ô nên quần áo tôi ướt hết.', true],
    [2, '間に合う', 'まにあう', 'maniau', 'GIAN HỢP', 'kịp giờ, kịp chuyến', 'Luôn đi với trợ từ 「に」 (終電に間に合う / 締め切りに間に合う), tuyệt đối không dùng を.', '急いで駅へ行けば、七時の電車に間に合うでしょう。', 'いそいでえきへいけば、しちじのでんしゃにまにあうでしょう。', 'Nếu vội đến ga thì có lẽ sẽ kịp chuyến tàu lúc bảy giờ.', true],
    [2, '支度する', 'したくする', 'shitaku suru', 'CHI ĐỘ', 'chuẩn bị (cơm nước, đồ ra ngoài)', 'Dùng nhiều cho sửa soạn cá nhân/bữa ăn (食事の支度 / 出かける支度), đời thường hơn 準備する.', '旅行の支度をするために、必要な物をリストにしました。', 'りょこうのしたくをするために、ひつようなものをりすとにしました。', 'Để chuẩn bị cho chuyến đi, tôi đã lập danh sách những thứ cần thiết.', false],
    [2, '故障する', 'こしょうする', 'koshou suru', 'CỐ CHƯỚNG', 'bị hỏng, trục trặc máy móc', 'Chỉ dùng cho máy móc/thiết bị (機械が故障する); chữ 障 có trường âm しょう, chữ 故 đọc ngắn こ.', '洗濯機が故障したため、修理の人に来てもらいました。', 'せんたくきがこしょうしたため、しゅうりのひとにきてもらいました。', 'Máy giặt bị hỏng nên tôi đã nhờ thợ sửa đến.', false],
    [2, '留守', 'るす', 'rusu', 'LƯU THỦ', 'vắng nhà', 'Bẫy đọc đặc biệt không có trường âm: 「るす」; nhớ 2 cụm 留守にする (đi vắng) và 留守番 (trông nhà).', '午後は留守にしますので、荷物は玄関に置いてください。', 'ごごはるすにしますので、にもつはげんかんにおいてください。', 'Buổi chiều nhà tôi vắng người nên xin hãy để bưu kiện ở cửa ra vào.', false],
    [2, '不足する', 'ふそくする', 'fusoku suru', 'BẤT TÚC', 'thiếu hụt, không đủ', 'Đi với が (水不足 / 人手が不足する), trang trọng hơn 足りない và thường xuất hiện trong bài đọc hiểu N3.', 'この地域では、子どもが遊ぶ場所が不足しています。', 'このちいきでは、こどもがあそぶばしょがふそくしています。', 'Ở khu vực này đang thiếu nơi vui chơi dành cho trẻ em.', false],

    [3, '報道', 'ほうどう', 'houdou', 'BÁO ĐẠO', 'đưa tin, truyền thông báo chí', 'Cả hai chữ Hán đều có trường âm 「ほうどう」; hay gặp cấu trúc trích nguồn tin 「報道によると」.', 'その事故は多くの新聞やテレビで報道されました。', 'そのじこはおおくのしんぶんやてれびでほうどうされました。', 'Vụ tai nạn đó đã được nhiều báo và đài truyền hình đưa tin.', true],
    [3, '調査', 'ちょうさ', 'chousa', 'ĐIỀU TRA', 'điều tra, khảo sát', 'Chữ 調 có trường âm ちょう, chữ 査 đọc ngắn さ; hay đi với 原因を調査する hoặc 調査結果.', '市は住民の意見を調査して、新しい計画を作りました。', 'しはじゅうみんのいけんをちょうさして、あたらしいけいかくをつくりました。', 'Thành phố đã khảo sát ý kiến cư dân rồi lập kế hoạch mới.', true],
    [3, '影響', 'えいきょう', 'eikyou', 'ẢNH HƯỞNG', 'ảnh hưởng, tác động', 'Cấu trúc cố định cực hay ra thi: 「AはBに影響を与える」 (A gây ảnh hưởng lên B) hoặc 「影響を受ける」.', '長い雨は野菜の値段に大きな影響を与えました。', 'ながいあめはやさいのねだんにおおきなえいきょうをあたえました。', 'Mưa kéo dài đã ảnh hưởng lớn đến giá rau.', true],
    [3, '話題', 'わだい', 'wadai', 'THOẠI ĐỀ', 'chủ đề nóng, đề tài bàn tán', 'Đi với 話題になる (trở thành tâm điểm bàn luận); phân biệt với 問題 là vấn đề cần giải quyết.', '新しい映画が若者の間で話題になっています。', 'あたらしいえいががわかもののあいだでわだいになっています。', 'Bộ phim mới đang trở thành đề tài được giới trẻ bàn luận.', true],
    [3, '制度', 'せいど', 'seido', 'CHẾ ĐỘ', 'chế độ, cơ chế chính sách', 'Chữ 制 có trường âm せい, chữ 度 đọc ngắn ど; đi với 制度を利用する / 新しい制度を導入する.', 'この制度を利用すれば、学生は交通費を少し節約できます。', 'このせいどをりようすれば、がくせいはこうつうひをすこしせつやくできます。', 'Nếu sử dụng chế độ này, học sinh có thể tiết kiệm một ít chi phí đi lại.', false],
    [3, '政治', 'せいじ', 'seiji', 'CHÍNH TRỊ', 'chính trị', 'Đi với 政治に関心を持つ (quan tâm tới chính trị); phân biệt với 政府 (せいふ = chính phủ).', '若い世代も政治に関心を持つことが大切だと思います。', 'わかいせだいもせいじにかんしんをもつことがたいせつだとおもいます。', 'Tôi nghĩ thế hệ trẻ cũng cần quan tâm đến chính trị.', false],
    [3, '地域', 'ちいき', 'chiiki', 'ĐỊA VỰC', 'khu vực, cộng đồng địa phương', 'Chú ý hai chữ い liền nhau 「ちいき」; hay dùng trong bài đọc N3 về hoạt động cộng đồng (地域の活動).', '地域の人々が協力して、公園をきれいにしました。', 'ちいきのひとびとがきょうりょくして、こうえんをきれいにしました。', 'Người dân địa phương đã hợp tác làm sạch công viên.', false],
    [3, '状況', 'じょうきょう', 'joukyou', 'TRẠNG HUỐNG', 'tình hình, bối cảnh thực tế', 'Cả hai chữ đều có trường âm 「じょうきょう」; chỉ hoàn cảnh xung quanh rộng hơn 状態 (trạng thái của vật).', '電車の状況によっては、到着が遅れるかもしれません。', 'でんしゃのじょうきょうによっては、とうちゃくがおくれるかもしれません。', 'Tùy tình hình tàu điện, có thể việc đến nơi sẽ bị muộn.', false],

    [4, '取り消す', 'とりけす', 'torikesu', 'THỦ TIÊU', 'hủy bỏ (đặt chỗ, lời nói)', 'Đừng nhầm với 取り替える (thay cái mới); 予約を取り消す bằng nghĩa với キャンセルする.', '台風が近づいているため、旅行の予約を取り消しました。', 'たいふうがちかづいているため、りょこうのよやくをとりけしました。', 'Vì bão đang đến gần nên tôi đã hủy đặt chỗ cho chuyến đi.', true],
    [4, '引き受ける', 'ひきうける', 'hikiukeru', 'DẪN THỤ', 'đảm nhận, nhận lời gánh vác', 'Đi với 仕事を引き受ける / 役目を引き受ける khi nhận trách nhiệm hoặc lời nhờ cậy từ người khác.', '難しい役目でしたが、彼は最後まで引き受けてくれました。', 'むずかしいやくめでしたが、かれはさいごまでひきうけてくれました。', 'Đó là nhiệm vụ khó nhưng anh ấy đã nhận đảm đương đến cùng.', true],
    [4, '追いつく', 'おいつく', 'oitsuku', 'TRUY CẬP', 'đuổi kịp, bắt kịp', 'Đi với trợ từ 「に」 (友達に追いつく); phân biệt với 追い越す (vượt qua mặt, đi với を).', '毎日練習したので、クラスの友達に追いつくことができました。', 'まいにちれんしゅうしたので、くらすのともだちにおいつくことができました。', 'Nhờ luyện tập mỗi ngày, tôi đã có thể đuổi kịp các bạn cùng lớp.', true],
    [4, '見直す', 'みなおす', 'minaosu', 'KIẾN TRỰC', 'xem xét lại để cải thiện', 'Ghép Vます + 直す chỉ việc làm lại theo hướng tốt hơn (計画を見直す = rà soát sửa lại kế hoạch).', '出費が多くなったので、毎月の予算を見直すことにしました。', 'しゅっぴがおおくなったので、まいつきのよさんをみなおすことにしました。', 'Vì chi tiêu tăng nên tôi đã quyết định xem xét lại ngân sách hàng tháng.', true],
    [4, '取り替える', 'とりかえる', 'torikaeru', 'THỦ THẾ', 'thay mới, đổi vật khác', 'Cấu trúc 「AをBに取り替える」 (thay A cũ/hỏng bằng B mới); đối chiếu kỹ với 取り消す (hủy bỏ).', '壊れた電球を、新しいものに取り替えてください。', 'こわれたでんきゅうを、あたらしいものにとりかえてください。', 'Xin hãy thay bóng đèn bị hỏng bằng một cái mới.', false],
    [4, '繰り返す', 'くりかえす', 'kurikaesu', 'QUY PHẢN', 'lặp đi lặp lại', 'Tha động từ đi với を (練習を繰り返す / 同じミスを繰り返す) — từ vựng tần suất rất cao ở đề đọc N3.', '大切な文法は、例文を声に出して何度も繰り返しましょう。', 'たいせつなぶんぽうは、れいぶんをこえにだしてなんどもくりかえしましょう。', 'Với ngữ pháp quan trọng, hãy đọc ví dụ thành tiếng và lặp lại nhiều lần.', false],
    [4, '広がる', 'ひろがる', 'hirogaru', 'QUẢNG', 'lan rộng, mở rộng ra', 'Đuôi -aru là tự động từ đi với が (うわさが広がる); muốn nói con người mở rộng cái gì dùng 広げる.', '便利なサービスが紹介されて、利用者が全国に広がりました。', 'べんりなさーびすがしょうかいされて、りようしゃがぜんこくにひろがりました。', 'Dịch vụ tiện lợi được giới thiệu và người dùng đã lan rộng khắp cả nước.', false],
    [4, '整う', 'ととのう', 'totonou', 'CHỈNH', 'hoàn tất, sẵn sàng chỉnh tề', 'Tự động từ đi với が (準備が整う = khâu chuẩn bị đã sẵn sàng); tha động từ tương ứng là 整える.', '会議の準備が整ったら、参加者に知らせてください。', 'かいぎのじゅんびがととのったら、さんかしゃにしらせてください。', 'Khi chuẩn bị cuộc họp xong xuôi, hãy thông báo cho người tham gia.', false],

    [5, 'かなり', 'かなり', 'kanari', 'PHÓ TỪ N3', 'khá là, tương đối nhiều', 'Mức độ cao hơn 少し nhưng mềm hơn とても; bổ nghĩa trực tiếp cho tính từ hoặc động từ.', '駅からかなり遠いので、バスで行ったほうがいいです。', 'えきからかなりとおいので、ばすでいったほうがいいです。', 'Vì khá xa nhà ga nên đi bằng xe buýt thì hơn.', true],
    [5, 'とうとう', 'とうとう', 'toutou', 'PHÓ TỪ N3', 'cuối cùng thì (sau quá trình dài)', 'Dùng cho cả kết quả tốt lẫn xấu sau chuỗi sự việc kéo dài (khác やっと chỉ dùng cho điều mong đợi).', '何度も修理したが、とうとう新しいパソコンを買いました。', 'なんどもしゅうりしたが、とうとうあたらしいぱそこんをかいました。', 'Đã sửa nhiều lần nhưng cuối cùng tôi vẫn mua máy tính mới.', true],
    [5, 'それぞれ', 'それぞれ', 'sorezore', 'PHÓ TỪ N3', 'mỗi người, từng cái riêng', 'Có thể đứng trước danh từ dạng 「それぞれの + N」 hoặc đứng độc lập làm phó từ trước động từ.', '参加者はそれぞれ違う意見を持っていました。', 'さんかしゃはそれぞれちがういけんをもっていました。', 'Mỗi người tham gia đều có ý kiến khác nhau.', true],
    [5, 'つまり', 'つまり', 'tsumari', 'PHÓ TỪ N3', 'tóm lại là, nói cách khác', 'Từ khóa vàng trong Đọc hiểu N3: câu nằm ngay sau 「つまり」 chính là tóm tắt ý chính của tác giả.', '彼はまだ返事をしていません。つまり、決めていないのでしょう。', 'かれはまだへんじをしていません。つまり、きめていないのでしょう。', 'Anh ấy vẫn chưa trả lời. Nói cách khác, có lẽ anh ấy chưa quyết định.', true],
    [5, 'なるべく', 'なるべく', 'narubeku', 'PHÓ TỪ N3', 'cố gắng hết mức có thể', 'Gần nghĩa với できるだけ, rất hay đi kèm ～ようにする (cố gắng duy trì thói quen) hoặc câu nhờ vả.', '健康のため、なるべく階段を使うようにしています。', 'けんこうのため、なるべくかいだんをつかうようにしています。', 'Vì sức khỏe, tôi cố gắng sử dụng cầu thang nhiều nhất có thể.', false],
    [5, '一方', 'いっぽう', 'ippou', 'NHẤT PHƯƠNG', 'mặt khác, trong khi đó', 'Biến âm ngắt 「いっぽう」; đứng giữa 2 vế 「A一方で、B」 chỉ sự đối lập, còn 「Vる一方だ」 là ngày càng tăng/giảm 1 chiều.', '町の人口が増える一方で、農村では若者が減っています。', 'まちのじんこうがふえるいっぽうで、のうそんではわかものがへっています。', 'Trong khi dân số thành phố tăng thì ở nông thôn người trẻ lại giảm.', false],
    [5, 'たとえ', 'たとえ', 'tatoe', 'PHÓ TỪ N3', 'dù cho, giả sử có...', 'Công thức bắt cặp 3 giây trong đề thi: thấy 「たとえ」 ở đầu vế thì đuôi vế bắt buộc tìm 「～ても / ～でも」.', 'たとえ時間がかかっても、自分で最後までやってみたいです。', 'たとえじかんがかかっても、じぶんでさいごまでやってみたいです。', 'Dù mất thời gian, tôi vẫn muốn tự mình làm đến cùng.', false],
    [5, 'それに', 'それに', 'soreni', 'PHÓ TỪ N3', 'hơn nữa, thêm vào đó', 'Dùng để cộng thêm lý do/ưu điểm cùng chiều; không nhầm với そのため (vì vậy — chỉ kết quả).', 'この店は安くておいしいです。それに、駅から近いです。', 'このみせはやすくておいしいです。それに、えきからちかいです。', 'Quán này vừa rẻ vừa ngon. Hơn nữa, nó còn gần nhà ga.', false]
  ];

  const vocab = rows.map((r, i) => ({
    id: `n3_v${String(i + 1).padStart(2, '0')}`,
    topic: T[r[0]],
    jp: r[1],
    kana: r[2],
    romaji: r[3],
    hanViet: r[4],
    meaningVi: r[5],
    nuanceTip: r[6],
    exampleJp: r[7],
    exampleKana: r[8],
    exampleVi: r[9],
    hot: r[10]
  }));

  const grammarRows = [
    ['Nguyên nhân & Kết quả', '～おかげで', 'nhờ vào (kết quả tốt)', 'V / Aい (thể thường) / Aな + な / N + の + おかげで', 'Kết quả tốt đẹp, biết ơn thì chốt おかげで; nếu kết quả xấu hoặc đổ lỗi thì đổi sang せいで.', '先生のおかげで、日本語の発音がよくなりました。', 'せんせいのおかげで、にほんごのはつおんがよくなりました。', 'Nhờ giáo viên mà phát âm tiếng Nhật của tôi đã tốt lên.', true],
    ['Nguyên nhân & Kết quả', '～せいで', 'tại vì, do (kết quả xấu)', 'V / Aい (thể thường) / Aな + な / N + の + せいで', 'Vế sau luôn mang sắc thái tiêu cực, thiệt hại hoặc phàn nàn; tuyệt đối không dùng cho kết quả tích cực.', '大雨のせいで、電車が一時間も遅れました。', 'おおあめのせいで、でんしゃがいちじかんもおくれました。', 'Tại mưa lớn nên tàu điện đã trễ hẳn một tiếng.', true],
    ['Nguyên nhân & Kết quả', '～ために（原因）', 'do, bởi vì (nguyên nhân khách quan)', 'V / Aい (thể thường) / Aな + な / N + の + ために', 'Khác Vる + ために (để làm gì), khi đứng sau Vた / tính từ / Nの thì ために chỉ nguyên nhân khách quan trang trọng.', '雪が降ったために、試合は中止になりました。', 'ゆきがふったために、しあいはちゅうしになりました。', 'Do tuyết rơi nên trận đấu đã bị hủy.', true],
    ['Nguyên nhân & Kết quả', '～によって', 'do bởi / tùy theo / thông qua', 'N + によって / N + による + N', 'Đứng sau danh từ chỉ nguyên nhân, phương tiện hoặc sự khác biệt tùy đối tượng; trước danh từ đổi thành による.', '新しい薬の開発によって、多くの人が助かりました。', 'あたらしいくすりのかいはつによって、おおくのひとがたすかりました。', 'Nhờ phát triển loại thuốc mới mà nhiều người đã được cứu.', false],
    ['Nguyên nhân & Kết quả', '～結果', 'kết quả là (sau quá trình)', 'Vた + 結果 / N + の + 結果', 'Dùng sau một quá trình điều tra, bàn bạc hoặc nỗ lực đã thực hiện (luôn đi với Vた hoặc Nの).', '何度も話し合った結果、別の方法を選びました。', 'なんどもはなしあったけっか、べつのほうほうをえらびました。', 'Sau khi trao đổi nhiều lần, chúng tôi đã chọn một phương pháp khác.', false],
    ['Nguyên nhân & Kết quả', '～おそれがある', 'e rằng có nguy cơ (xấu)', 'Vる / N + の + おそれがある', 'Văn phong bản tin, cảnh báo thiên tai hoặc rủi ro xấu; không dùng cho dự đoán tích cực.', 'このまま雨が続くと、川があふれるおそれがあります。', 'このままあめがつづくと、かわがあふれるおそれがあります。', 'Nếu mưa cứ tiếp tục như thế này thì có nguy cơ sông bị tràn.', false],
    ['Đối lập & Phủ định bộ phận', '～わけではない', 'không hẳn là, không có nghĩa là', 'V / Aい (thể thường) / Aな + な / N + な/という + わけではない', 'Phủ định một phần suy diễn cực đoan; cực hay bắt cặp với phó từ 必ずしも / 特に ở đầu câu.', '甘い物が嫌いなわけではないが、毎日は食べません。', 'あまいものがきらいなわけではないが、まいにちはたべません。', 'Không hẳn là tôi ghét đồ ngọt, nhưng tôi không ăn mỗi ngày.', true],
    ['Đối lập & Phủ định bộ phận', '～とは限らない', 'chưa chắc đã, không nhất thiết lúc nào cũng', 'V / Aい / Aな / N (thể thường, bỏ だ hoặc giữ だ) + とは限らない', 'Bác bỏ một nhận định vơ đũa cả nắm; thấy 「いつも / みんな / 必ずしも」 ở đầu câu thì ưu tiên xét ngay.', '高い物が必ずしもよいとは限りません。', 'たかいものがかならずしもよいとはかぎりません。', 'Đồ đắt tiền không nhất thiết lúc nào cũng tốt.', true],
    ['Đối lập & Phủ định bộ phận', '～一方で', 'mặt khác, song song đó', 'V / Aい (thể thường) / Aな + な/である + 一方で', 'So sánh 2 mặt đối lập cùng tồn tại; đừng nhầm với Vる + 一方だ (càng ngày càng biến đổi 1 chiều).', '便利になった一方で、人と話す時間が減りました。', 'べんりになったいっぽうで、ひととはなすじかんがへりました。', 'Mặt khác, dù trở nên tiện lợi nhưng thời gian trò chuyện với mọi người đã giảm.', true],
    ['Đối lập & Phủ định bộ phận', '～反面', 'mặt trái lại (của cùng 1 chủ thể)', 'V / Aい (thể thường) / Aな + な/である + 反面', 'Nêu ưu điểm và nhược điểm đối lập của CÙNG một sự vật/công việc.', 'この仕事は給料が高い反面、休みが少ないです。', 'このしごとはきゅうりょうがたかいはんめん、やすみがすくないです。', 'Công việc này lương cao nhưng mặt trái là ngày nghỉ ít.', false],
    ['Đối lập & Phủ định bộ phận', '～どころか', 'chẳng những không... mà trái lại còn', 'V / Aい (thể thường) / Aな + な / N + どころか', 'Thực tế ngược hẳn hoặc vượt xa mức độ nêu ở vế trước.', '彼は謝るどころか、自分の間違いを認めませんでした。', 'かれはあやまるどころか、じぶんのまちがいをみとめませんでした。', 'Anh ấy chẳng những không xin lỗi mà còn không thừa nhận lỗi của mình.', false],
    ['Đối lập & Phủ định bộ phận', '～に対して', 'trái ngược với / đối với', 'N + に対して / V・A + のに対して', 'Khi nối bằng 「のに対して」 mang nghĩa tương phản rõ rệt giữa 2 chủ thể A và B (ví dụ anh trai ↔ em trai).', '兄が外で遊ぶのに対して、弟は家で本を読みます。', 'あにがそとであそぶのにたいして、おとうとはいえでほんをよみます。', 'Trong khi anh trai chơi ở ngoài thì em trai đọc sách ở nhà.', false],
    ['Thời gian & Tần suất', '～うちに', 'nhân lúc còn, tranh thủ trước khi', 'Vる / Vている / Vない / Aい / Aな + な / N + の + うちに', 'Làm ngay vế sau trước khi trạng thái ở vế trước biến mất (còn nóng, còn sáng, chưa quên).', '温かいうちに、このスープを飲んでください。', 'あたたかいうちに、このすーぷをのんでください。', 'Hãy uống món súp này nhân lúc nó còn nóng.', true],
    ['Thời gian & Tần suất', '～最中に', 'đúng ngay giữa lúc đang...', 'Vている + 最中に / N + の + 最中に', 'Vế sau thường là sự cố bất ngờ xen ngang làm gián đoạn hành động đang cao trào.', '食事の最中に電話が鳴って、話が止まりました。', 'しょくじのさいちゅうにでんわがなって、はなしがとまりました。', 'Điện thoại reo ngay giữa bữa ăn khiến cuộc trò chuyện bị ngắt.', true],
    ['Thời gian & Tần suất', '～たびに', 'cứ mỗi lần... là lại...', 'Vる + たびに / N + の + たびに', 'Chỉ đi với động từ nguyên mẫu Vる (tuyệt đối không chia Vた trước たびに).', 'この写真を見るたびに、旅行のことを思い出します。', 'このしゃしんをみるたびに、りょこうのことをおもいだします。', 'Mỗi lần xem bức ảnh này tôi lại nhớ về chuyến du lịch.', true],
    ['Thời gian & Tần suất', '～ついでに', 'nhân tiện, tiện thể', 'Vる / Vた + ついでに / N + の + ついでに', 'Vế 1 là việc chính, vế 2 là việc phụ tiện đường làm luôn.', '銀行へ行くついでに、郵便局にも寄ってきました。', 'ぎんこうへいくついでに、ゆうびんきょくにもよってきました。', 'Nhân tiện đến ngân hàng, tôi cũng ghé bưu điện.', false],
    ['Thời gian & Tần suất', '～たばかり', 'vừa mới (theo cảm nhận người nói)', 'Vた + ばかりだ / ばかりの + N', 'Khác Vたところ (vừa tức thì theo đồng hồ), たばかり diễn tả cảm giác chủ quan là mới chưa lâu.', '昼ご飯を食べたばかりなので、まだおなかがいっぱいです。', 'ひるごはんをたべたばかりなので、まだおなかがいっぱいです。', 'Tôi vừa ăn trưa xong nên vẫn còn no.', false],
    ['Chủ đề, Phạm vi & Giả định', '～に関して', 'liên quan đến, về vấn đề', 'N + に関して / N + に関する + N', 'Dạng trang trọng của について; nhớ quy tắc nối danh từ phía sau bắt buộc dùng 「に関する + N」.', '環境問題に関して、専門家の意見を聞きました。', 'かんきょうもんだいにかんして、せんもんかのいけんをききました。', 'Tôi đã nghe ý kiến chuyên gia liên quan đến vấn đề môi trường.', true],
    ['Chủ đề, Phạm vi & Giả định', '～にとって', 'đối với (xét trên lập trường / đánh giá)', 'N + にとって（は / も / の）', 'Vế sau luôn là tính từ/nhận định đánh giá (quan trọng, khó, cần thiết); nếu là hành động hướng tới ai thì dùng に対して.', '学生にとって、図書館は勉強に集中できる場所です。', 'がくせいにとって、としょかんはべんきょうにしゅうちゅうできるばしょです。', 'Đối với học sinh, thư viện là nơi có thể tập trung học.', true],
    ['Chủ đề, Phạm vi & Giả định', '～さえ～ば', 'chỉ cần... thì mọi thứ khác đều ổn', 'N + さえ + Vば/Aければ / Vます(bỏ ます) + さえすれば', 'Nêu 1 điều kiện tối thiểu duy nhất; bắt cặp cố định 「さえ」 ở trước và chia điều kiện 「～ば / なら」 ở sau.', '時間さえあれば、最後まで手伝うことができます。', 'じかんさえあれば、さいごまでてつだうことができます。', 'Chỉ cần có thời gian thì tôi có thể giúp đến cùng.', false]
  ];

  const patterns = grammarRows.map((r, i) => ({
    id: `n3_g${String(i + 1).padStart(2, '0')}`,
    category: r[0],
    structure: r[1],
    meaningVi: r[2],
    formation: r[3],
    scanCueVi: r[4],
    exampleJp: r[5],
    exampleKana: r[6],
    exampleVi: r[7],
    hot: r[8]
  }));

  const qrows = [
    ['kanji-reading', 0, 'Chọn cách đọc đúng của từ Hán tự N3 「応募」:', ['おうぼ', 'おぼう', 'おうほ', 'おぼ'], 0, '応募 (ỨNG MỘ) đọc là 「おうぼ」: 応 có trường âm おう, 募 đọc ngắn ぼ (không phải ほ). Đây là bẫy trường âm rất hay gặp ở Mondai 1.'],
    ['vocab-context', 0, 'Khi công ty tuyển chọn và nhận nhân viên mới vào làm, ta dùng động từ nào?', ['採用する', '退職する', '勤務する', '残業する'], 0, '採用する (THẢI DỤNG) là tuyển dụng nhân sự; 退職する là nghỉ việc, 勤務する là đang công tác và 残業する là tăng ca.'],
    ['grammar-trap', 0, 'Chọn trợ từ chuẩn N3: 求人（　）応募しました。', ['に', 'を', 'が', 'で'], 0, 'Ứng tuyển vào vị trí/tin tuyển dụng nào luôn dùng cấu trúc cố định 「～に応募する」, không dùng を.'],
    ['kanji-reading', 1, 'Chọn cách đọc đúng của động từ 「断る」 (từ chối):', ['ことわる', 'だんる', 'ことる', 'だんわる'], 0, '断る đứng một mình với okurigana る đọc theo âm KUN là 「ことわる」 (âm ON だん chỉ dùng trong từ ghép như 判断・無断).'],
    ['vocab-context', 1, 'Điền từ hợp ngữ cảnh: 招待を受けられないので、相手に丁寧に（　）。', ['断りました', '誘いました', '伝わりました', '悩みました'], 0, 'Không thể nhận lời mời nên đã lịch sự từ chối (丁寧に断りました); 誘う là rủ, 伝わる là được truyền tới.'],
    ['grammar-trap', 1, 'Điền trợ từ đúng: 困ったとき、先生（　）相談します。', ['に', 'を', 'へと', 'からに'], 0, 'Người mà mình tìm đến xin lời khuyên đi với trợ từ 「に」 (先生に相談する); nội dung bàn bạc mới đi với を hoặc について.'],
    ['kanji-reading', 2, 'Chọn cách đọc chính xác của từ 「片付ける」 (dọn dẹp):', ['かたづける', 'へんづける', 'かたつける', 'かたづかる'], 0, '片付ける đọc là 「かたづける」 với biến âm nối (rendaku) từ つ → づ và đuôi tha động từ ける.'],
    ['vocab-context', 2, 'Cụm từ tự nhiên nhất để nói "đun sôi nước pha trà" là gì?', ['お湯を沸かす', '水が濡れる', '部屋を片付ける', '機械が故障する'], 0, 'お湯を沸かす là cụm cố định "đun nước nóng" (tha động từ đuôi ～す); 沸く mới là tự động từ nước tự sôi.'],
    ['grammar-trap', 2, 'Điền trợ từ chuẩn: 急いだおかげで、電車の時間（　）間に合いました。', ['に', 'を', 'が', 'と'], 0, 'Kịp giờ/kịp chuyến tàu bắt buộc đi với trợ từ 「に」 (時間に間に合う), bẫy đề rất hay lừa chọn を.'],
    ['kanji-reading', 3, 'Chọn cách đọc đúng của từ 「影響」 (ẢNH HƯỞNG):', ['えいきょう', 'えいごう', 'かげきょう', 'えきょう'], 0, '影響 đọc là 「えいきょう」 — cả hai chữ 影 (えい) và 響 (きょう) đều có trường âm theo quy tắc vần Hán-Việt -anh/-ương.'],
    ['vocab-context', 3, 'Hành động thành phố khảo sát, thu thập chi tiết ý kiến cư dân gọi là gì?', ['調査', '報道', '話題', '制度'], 0, '調査 (ĐIỀU TRA) là khảo sát/tìm hiểu thực tế; 報道 là đưa tin lên báo đài, 話題 là chủ đề bàn tán.'],
    ['grammar-trap', 3, 'Điền trợ từ trong cụm cố định N3: 新しい規則は生活（　）影響を与えます。', ['に', 'を', 'で', 'が'], 0, 'Cụm tủ N3 là 「Aに 影響を 与える」 (gây ảnh hưởng lên A) — trợ từ を đã đi với 影響 nên đối tượng chịu tác động phải dùng に.'],
    ['kanji-reading', 4, 'Chọn cách đọc đúng của động từ ghép 「取り消す」 (hủy bỏ):', ['とりけす', 'とりけず', 'とりしょうす', 'とりかえす'], 0, '取り消す đọc theo hai âm KUN ghép lại là 「とりけす」; đừng nhầm với 取り返す (とりかえす = lấy lại).'],
    ['vocab-context', 4, 'Động từ nào diễn tả việc nhận lời đảm đương một công việc/trách nhiệm được giao?', ['引き受ける', '追いつく', '見直す', '取り替える'], 0, '引き受ける là đứng ra nhận trách nhiệm/công việc; 追いつく là đuổi kịp, 見直す là rà soát sửa lại.'],
    ['grammar-trap', 4, 'Điền động từ hợp nghĩa: 計画をもう一度検討して改善するため、計画を（　）ことにした。', ['見直す', '追い越す', '取り消される', '引き受ける'], 0, '見直す (xem xét lại để điều chỉnh tốt hơn) khớp hoàn toàn với ngữ cảnh rà soát và cải thiện kế hoạch.'],
    ['kanji-reading', 5, 'Từ nào dưới đây gần nghĩa nhất với phó từ chỉ mức độ 「かなり」 (khá là)?', ['相当', 'しばらく', 'たまたま', 'まもなく'], 0, '相当 (そうとう = tương đương/khá nhiều) gần nghĩa nhất với かなり; しばらく là một lúc, たまたま là tình cờ, まもなく là sắp sửa.'],
    ['vocab-context', 5, 'Chọn phó từ tự nhiên nhất: 何度も修理したが、（　）新しいパソコンを買いました。', ['とうとう', 'それに', 'つまり', 'なるべく'], 0, 'とうとう diễn tả kết cục cuối cùng sau một quá trình kéo dài (sửa mãi cuối cùng vẫn phải mua máy mới).'],
    ['grammar-trap', 5, 'Bắt cặp ngữ pháp 3 giây: たとえ雨が（　）、試合をします。', ['降っても', '降るから', '降れば', '降ったので'], 0, 'Thấy 「たとえ」 ở đầu câu thì theo sau bắt buộc chia giả định nhượng bộ 「～ても / ～でも」 (dù mưa vẫn thi đấu).'],
    ['kanji-reading', 0, 'Chọn cách đọc đúng của từ 「責任」 (TRÁCH NHIỆM):', ['せきにん', 'せきじん', 'せっにん', 'せきねん'], 0, '責任 đọc là 「せきにん」: 責 (せき) giữ nguyên âm κ không biến thành âm ngắt っ, 任 đọc âm ON là にん.'],
    ['vocab-context', 1, 'Muốn nói "truyền đạt suy nghĩ của mình cho đối phương", ta chọn động từ nào?', ['伝える', '誤解する', '悩む', '尊敬する'], 0, '伝える là tha động từ truyền đạt thông tin/tình cảm tới người khác (気持ちを相手に伝える).'],
    ['grammar-trap', 2, 'Chọn dạng đúng dựa theo Tự/Tha động từ: 部屋を（　）から、友達を呼びましょう。', ['片付けて', '片付いて', '片付けるので', '片付けたらに'], 0, 'Trước chỗ trống có trợ từ 「を」 nên bắt buộc dùng tha động từ 片付ける chia sang てから (dọn phòng xong rồi mới gọi bạn).'],
    ['kanji-reading', 3, 'Chọn cách đọc đúng của từ 「制度」 (CHẾ ĐỘ):', ['せいど', 'せいとう', 'せど', 'しょうど'], 0, '制度 đọc là 「せいど」: 制 (CHẾ, vần -ê → えい = せい) có trường âm, 度 đọc ngắn là ど.'],
    ['vocab-context', 4, 'Động từ nào mang nghĩa "lặp đi lặp lại cùng một việc nhiều lần"?', ['繰り返す', '広がる', '整う', '取り消す'], 0, '繰り返す (くりかえす) là lặp đi lặp lại; 広がる là lan rộng, 整う là chỉnh tề/sẵn sàng.'],
    ['grammar-trap', 5, 'Chọn cấu trúc đối lập phù hợp: 町の人口が増える（　）、村では若者が減っている。', ['一方で', 'つまり', 'それに', 'たとえ'], 0, 'Hai vế nêu hai xu hướng trái ngược song song (thành phố tăng ↔ nông thôn giảm) nên dùng 「一方で」.']
  ];

  const quizzes = qrows.map((r, i) => {
    const rot = (i + 1) % 4;
    const opts = r[3].slice(rot).concat(r[3].slice(0, rot));
    const ans = (r[4] - rot + 4) % 4;
    return {
      id: `n3_q${String(i + 1).padStart(2, '0')}`,
      kind: r[0],
      topic: T[r[1]],
      prompt: r[2],
      options: opts,
      answerIndex: ans,
      explanationVi: r[5]
    };
  });

  const roadmap = [
    {
      id: 'sp_1',
      weeks: 'Tuần 1–2',
      title: 'Củng cố nền & Chẩn đoán điểm xuất phát',
      ieltsFocus: 'Test chẩn đoán L/R, nắm vững cấu trúc đoạn văn Writing Task 2 và sửa lỗi câu đơn Band 5.0.',
      n3Focus: 'Hệ thống lại nền N4, thuộc 16 từ N3 nhóm Công việc & Giao tiếp và giữ chắc mốc >= 19/60 mỗi phần.',
      dailyChecklist: [
        'Lật 8 thẻ Flashcard IELTS 6.0 và đọc to câu mẫu tiếng Anh.',
        'Lật 8 thẻ từ vựng JLPT N3 kèm ghi nhớ âm Hán-Việt & trợ từ.',
        'Nghe chủ động 15 phút (1 section IELTS Listening hoặc 5 câu Choukai N3).'
      ]
    },
    {
      id: 'sp_2',
      weeks: 'Tuần 3–4',
      title: 'Tăng tốc Collocations 6.0 & Từ vựng Chủ đề N3',
      ieltsFocus: 'Áp dụng cụm từ chủ đề Môi trường, Giáo dục, Công nghệ để nâng câu từ Band 5.0 lên 6.0.',
      n3Focus: 'Thuộc nhóm Đời sống & Xã hội-Tin tức N3, phân biệt rõ cặp Tự động từ / Tha động từ.',
      dailyChecklist: [
        'Viết 3 câu mở rộng ý Task 2 dùng đúng collocations vừa học.',
        'Ôn 6 mẫu ngữ pháp N3 nhóm Nguyên nhân & Kết quả (おかげで / せいで / ために).',
        'Làm 1 lượt Quiz nhanh 10 câu trên Studio và ôn lại ngay câu sai.'
      ]
    },
    {
      id: 'sp_3',
      weeks: 'Tuần 5–6',
      title: 'Khóa chặt Khung Writing/Speaking & Ngữ pháp Đối lập N3',
      ieltsFocus: 'Thuộc khung mô tả xu hướng Task 1 (tăng/đỉnh/so sánh) và nhượng bộ While it is true that ở Task 2.',
      n3Focus: 'Làm chủ nhóm Phủ định bộ phận & Đối lập (わけではない, とは限らない, 一方で, 反面).',
      dailyChecklist: [
        'Viết 1 đoạn Overview + Body ngắn (90 từ) cho biểu đồ Writing Task 1.',
        'Đọc thành tiếng 2 phút trả lời Speaking Part 2 có mệnh đề quan hệ.',
        'Đặt 3 câu tiếng Nhật dùng mẫu ngữ pháp N3 nhóm Đối lập.'
      ]
    },
    {
      id: 'sp_4',
      weeks: 'Tuần 7–8',
      title: 'Chiến thuật Bấm giờ Đọc – Nghe chạm ngưỡng an toàn',
      ieltsFocus: 'Đạt ổn định 23–25/40 câu Listening & Reading (mốc Band 6.0 cứng để gánh Writing 5.5).',
      n3Focus: 'Nắm trọn nhóm Thời gian (うちに, 最中に, たびに) và Động từ ghép + Phó từ N3 hay bẫy đề.',
      dailyChecklist: [
        'Làm 1 bài Reading passage bấm giờ 20 phút, ghi lại cặp từ paraphrase.',
        'Giải 1 bài đọc ngắn Dokkai N3, khoanh tròn từ nối つまり / 一方で.',
        'Chạy 1 phiên Pomodoro 25 phút không xao nhãng trên trang Studio.'
      ]
    },
    {
      id: 'sp_5',
      weeks: 'Tuần 9–10',
      title: 'Luyện đề tổng hợp & Quét sạch kho câu hay sai',
      ieltsFocus: 'Thi thử 2 đề Full 4 kỹ năng, giữ tổng điểm thành phần >= 23.5 (trung bình 5.875 làm tròn lên 6.0).',
      n3Focus: 'Thi thử 2 đề N3 chuẩn thời gian, hướng tới mốc 105+/180 và không phần nào dưới 24/60.',
      dailyChecklist: [
        'Mở chế độ "Ôn tập riêng câu từng làm sai" trong phòng Quiz cho tới khi sạch lỗi.',
        'Tự thu âm 3 câu hỏi Speaking Part 3 dùng cấu trúc I tend to think / Compared with.',
        'Rà lại toàn bộ thẻ đang gắn nhãn "Cần ôn lại" của cả IELTS và N3.'
      ]
    },
    {
      id: 'sp_6',
      weeks: 'Tuần 11–12',
      title: 'Ổn định điểm rơi & Tâm lý phòng thi',
      ieltsFocus: 'Kiểm soát phân bổ 20 phút Task 1 + 40 phút Task 2, rà lỗi chia động từ số ít/nhiều và mạo từ.',
      n3Focus: 'Ôn lướt các thẻ Tủ thi thật (Hot), nghe quen tốc độ Choukai thật và giữ nhịp sinh hoạt ổn định.',
      dailyChecklist: [
        'Duyệt nhanh danh sách "Chỉ hiện tủ trọng tâm" ở tab Công thức & Ngữ pháp.',
        'Làm 1 đề Quiz Song ngữ Kép (IELTS + N3) 15 câu giữ độ chính xác >= 85%.',
        'Kiểm tra lại mục tiêu trên Máy tính điểm để tự tin bước vào kỳ thi.'
      ]
    }
  ];

  return { vocab, patterns, quizzes, roadmap };
});
