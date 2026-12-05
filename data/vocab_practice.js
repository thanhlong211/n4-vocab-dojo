// Câu ví dụ theo ngữ cảnh cho từ vựng Tủ JLPT N4 + 30 câu luyện từ trong câu chuẩn đề JLPT N4 (Mondai 3, 4, 5)
const VOCAB_SENTENCES = {
  // Phó từ hay ra thi (#754 - #764)
  754: {
    jp: '春になって、だんだん暖かくなってきました。',
    kana: 'はるになって、だんだんあたたかくなってきました。',
    vi: 'Sang xuân rồi, trời dần dần trở nên ấm áp hơn.'
  },
  755: {
    jp: '薬を飲んだので、風邪がすっかり治りました。',
    kana: 'くすりをのんだので、かぜがすっかりなおりました。',
    vi: 'Vì đã uống thuốc nên cảm cúm đã khỏi hoàn toàn rồi.'
  },
  756: {
    jp: '漢字の読み方がなかなか覚えられません。',
    kana: 'かんじのよみかたがなかなかおぼえられません。',
    vi: 'Cách đọc chữ Kanji mãi mà tôi vẫn chưa nhớ được.'
  },
  757: {
    jp: '遅くなりましたから、そろそろ失礼します。',
    kana: 'おそくなりましたから、そろそろしつれいします。',
    vi: 'Đã muộn rồi nên tôi xin phép về trước đây.'
  },
  758: {
    jp: 'もうすぐ桜の季節になりますね。',
    kana: 'もうすぐさくらのきせつになりますね。',
    vi: 'Chẳng bao lâu nữa là đến mùa hoa anh đào rồi nhỉ.'
  },
  759: {
    jp: '朝から待っていた電車がとうとう来ました。',
    kana: 'あさからまっていたでんしゃがとうとうきました。',
    vi: 'Chuyến tàu mà tôi đợi từ sáng cuối cùng cũng đã đến.'
  },
  760: {
    jp: 'やはり日本製のカメラは丈夫で使いやすいです。',
    kana: 'やはりにほんせいのカメラはじょうぶでつかいやすいです。',
    vi: 'Quả nhiên máy ảnh sản xuất tại Nhật vừa bền vừa dễ dùng.'
  },
  761: {
    jp: '果物の中で、特にみかんが大好きです。',
    kana: 'くだもののなかで、とくにみかんがだいすきです。',
    vi: 'Trong các loại trái cây, đặc biệt là quýt thì tôi rất thích.'
  },
  762: {
    jp: '日本語はもちろん、英語も少し話せます。',
    kana: 'にほんごはもちろん、えいごもすこしはなせます。',
    vi: 'Tiếng Nhật thì tất nhiên rồi, tiếng Anh tôi cũng nói được một chút.'
  },
  763: {
    jp: '機会があったら、ぜひ京都へ行ってみたいです。',
    kana: 'きかいがあったら、ぜひきょうとへいってみたいです。',
    vi: 'Nếu có cơ hội, tôi nhất định muốn thử đi Kyoto một lần.'
  },
  764: {
    jp: 'ダイエット中なのに、ついケーキを食べてしまった。',
    kana: 'ダイエットちゅうなのに、ついケーキをたべてしまった。',
    vi: 'Đang ăn kiêng mà tôi lại lỡ ăn mất miếng bánh ngọt.'
  },
  // Động từ & Danh từ trọng tâm mới (#765 - #780)
  765: {
    jp: '二つの店の値段を比べてから買います。',
    kana: 'ふたつのみせのねだんをくらべてからかいます。',
    vi: 'Tôi so sánh giá của hai cửa hàng rồi mới mua.'
  },
  766: {
    jp: '夜遅く帰ると、母が心配しますよ。',
    kana: 'よるおそくかえると、ははがしんぱいしますよ。',
    vi: 'Nếu về nhà muộn vào ban đêm, mẹ sẽ lo lắng đấy.'
  },
  767: {
    jp: '熱が出たので、今日の授業を欠席します。',
    kana: 'ねつがでたので、きょうのじゅぎょうをけっせきします。',
    vi: 'Vì bị sốt nên hôm nay tôi xin nghỉ vắng buổi học.'
  },
  768: {
    jp: 'きのうの夜、大きな地震がありました。',
    kana: 'きのうのよる、おおきなじしんがありました。',
    vi: 'Tối hôm qua đã có một trận động đất lớn.'
  },
  769: {
    jp: '駅前のコインロッカーに荷物を預けました。',
    kana: 'えきまえのコインロッカーににもつをあずけました。',
    vi: 'Tôi đã gửi hành lý vào tủ khóa tự động trước nhà ga.'
  },
  770: {
    jp: '受付でお客様の傘を預かっています。',
    kana: 'うけつけでおきゃくさまのかさをあずかっています。',
    vi: 'Quầy lễ tân đang giữ hộ ô (dù) của quý khách.'
  },
  771: {
    jp: '週末、友達を映画に誘うつもりです。',
    kana: 'しゅうまつ、ともだちをえいがにさそうつもりです。',
    vi: 'Cuối tuần tôi định rủ bạn đi xem phim.'
  },
  772: {
    jp: '用事があるので、残念ですが招待を断りました。',
    kana: 'ようじがあるので、ざんねんですがしょうたいをことわりました。',
    vi: 'Vì có việc bận nên dù rất tiếc tôi đã từ chối lời mời.'
  },
  773: {
    jp: 'テストの点が良かったので、先生に褒められました。',
    kana: 'テストのてんがよかったので、せんせいにほめられました。',
    vi: 'Vì điểm kiểm tra tốt nên tôi đã được thầy giáo khen.'
  },
  774: {
    jp: '宿題を忘れて、先生に叱られました。',
    kana: 'しゅくだいをわすれて、せんせいにしかられました。',
    vi: 'Vì quên làm bài tập về nhà nên tôi bị thầy mắng.'
  },
  775: {
    jp: '約束に遅れたので、友達にすぐ謝りました。',
    kana: 'やくそくにおくれたので、ともだちにすぐあやまりました。',
    vi: 'Vì đến trễ hẹn nên tôi đã xin lỗi bạn ngay.'
  },
  776: {
    jp: '新しいアルバイト先を先輩に紹介してもらいました。',
    kana: 'あたらしいアルバイトさきをせんぱいにしょうかいしてもらいました。',
    vi: 'Tôi được đàn anh giới thiệu cho chỗ làm thêm mới.'
  },
  777: {
    jp: '誕生日のパーティーにクラスメートを招待しました。',
    kana: 'たんじょうびのパーティーにクラスメートをしょうたいしました。',
    vi: 'Tôi đã mời các bạn cùng lớp đến dự tiệc sinh nhật.'
  },
  778: {
    jp: '初めて来た友達に学校の中を案内しました。',
    kana: 'はじめてきたともだちにがっこうのなかをあんないしました。',
    vi: 'Tôi đã dẫn đường, giới thiệu bên trong trường cho người bạn mới đến lần đầu.'
  },
  779: {
    jp: '出発する前に、もう一度時間を確認してください。',
    kana: 'しゅっぱつするまえに、もういちどじかんをかくにんしてください。',
    vi: 'Trước khi xuất phát, hãy xác nhận lại thời gian một lần nữa.'
  },
  780: {
    jp: '大学の近くにあるコンビニでアルバイトをしています。',
    kana: 'だいがくのちかくにあるコンビニでアルバイトをしています。',
    vi: 'Tôi đang làm thêm tại cửa hàng tiện lợi gần trường đại học.'
  },
  // Câu ví dụ cho các từ tủ JLPT sẵn có trong bộ
  228: {
    jp: '入院した友達のお見舞いに行きました。',
    kana: 'にゅういんしたともだちのおみまいにいきました。',
    vi: 'Tôi đã đi thăm người bạn đang nằm viện.'
  },
  283: {
    jp: '急げば、9時の電車にまだ間に合いますよ。',
    kana: 'いそげば、くじのでんしゃにまだまにあいますよ。',
    vi: 'Nếu vội thì vẫn còn kịp chuyến tàu lúc 9 giờ đấy.'
  },
  306: {
    jp: 'スマホを見ながら歩くのはとても危険です。',
    kana: 'スマホをみながらあるくのはとてもきけんです。',
    vi: 'Vừa nhìn điện thoại vừa đi bộ rất là nguy hiểm.'
  },
  428: {
    jp: '駅から近い安いアパートを探しています。',
    kana: 'えきからちかいやすいアパートをさがしています。',
    vi: 'Tôi đang tìm căn hộ giá rẻ nằm gần nhà ga.'
  },
  432: {
    jp: '道で財布を拾ったので、交番に届けました。',
    kana: 'みちでさいふをひろったので、こうばんにとどけました。',
    vi: 'Vì nhặt được ví trên đường nên tôi đã mang nộp cho đồn cảnh sát.'
  },
  516: {
    jp: '古いパソコンが急に壊れてしまいました。',
    kana: 'ふるいパソコンがきゅうにこわれてしまいました。',
    vi: 'Chiếc máy tính cũ đột nhiên bị hỏng mất rồi.'
  },
  523: {
    jp: '電話番号を間違えてかけてしまいました。',
    kana: 'でんわばんごうをまちがえてかけてしまいました。',
    vi: 'Tôi đã gọi nhầm số điện thoại mất rồi.'
  },
  524: {
    jp: '大事なカギをどこかに落としてしまいました。',
    kana: 'だいじなカギをどこかにおとしてしまいました。',
    vi: 'Tôi làm rơi mất chiếc chìa khóa quan trọng ở đâu đó rồi.'
  },
  528: {
    jp: 'お客様が来る前に、部屋をきれいに片付けましょう。',
    kana: 'おきゃくさまがくるまえに、へやをきれいにかたづけましょう。',
    vi: 'Trước khi khách đến, chúng ta hãy dọn dẹp phòng cho gọn gàng nhé.'
  },
  545: {
    jp: 'テーブルの上にお皿とお箸を並べてください。',
    kana: 'テーブルのうえにおさらとおはしをならべてください。',
    vi: 'Hãy xếp đĩa và đũa lên trên bàn giúp tôi.'
  },
  550: {
    jp: '来年の旅行先は北海道に決めました。',
    kana: 'らいねんのりょこうさきはほっかいどうにきめました。',
    vi: 'Tôi đã quyết định điểm du lịch năm sau là Hokkaido.'
  },
  557: {
    jp: '来週の予定はまだ決まっていません。',
    kana: 'らいしゅうのよていはまだきまっていません。',
    vi: 'Dự định (lịch trình) tuần sau vẫn chưa được quyết định.'
  },
  579: {
    jp: '毎日少しずつ日本語の勉強を続けています。',
    kana: 'まいにちすこしずつにほんごのべんきょうをつづけています。',
    vi: 'Mỗi ngày tôi vẫn tiếp tục việc học tiếng Nhật từng chút một.'
  },
  580: {
    jp: '図書館で探していた本をやっと見つけました。',
    kana: 'としょかんでさがしていたほんをやっとみつけました。',
    vi: 'Cuối cùng tôi cũng đã tìm thấy cuốn sách đang kiếm ở thư viện.'
  },
  583: {
    jp: '日本語のスピーチ大会に申し込みました。',
    kana: 'にほんごのスピーチたいかいにもうしこみました。',
    vi: 'Tôi đã đăng ký tham gia cuộc thi hùng biện tiếng Nhật.'
  },
  651: {
    jp: '部長に「明日伺います」と伝えてください。',
    kana: 'ぶちょうに「あしたうかがいます」とつたえてください。',
    vi: 'Hãy nhắn lại với trưởng phòng rằng "Ngày mai tôi sẽ ghé qua".'
  },
  657: {
    jp: '日本で働いた経験がありますか。',
    kana: 'にほんではたらいたけいけんがありますか。',
    vi: 'Bạn đã có kinh nghiệm làm việc ở Nhật chưa?'
  },
  658: {
    jp: '遅刻した理由を先生に説明しました。',
    kana: 'ちこくしたりゆうをせんせいにせつめいしました。',
    vi: 'Tôi đã giải thích lý do đi muộn với giáo viên.'
  },
  664: {
    jp: '行けなくなったら、必ず連絡してください。',
    kana: 'いけなくなったら、かならずれんらくしてください。',
    vi: 'Nếu không đi được, nhất định phải liên lạc báo cho tôi biết nhé.'
  },
  665: {
    jp: '旅行の準備はもう全部終わりました。',
    kana: 'りょこうのじゅんびはもうぜんぶおわりました。',
    vi: 'Việc chuẩn bị cho chuyến du lịch đã xong hết cả rồi.'
  },
  666: {
    jp: 'この機械の使い方を分かりやすく説明してください。',
    kana: 'このきかいのつかいかたをわかりやすくせつめいしてください。',
    vi: 'Hãy giải thích cách sử dụng chiếc máy này thật dễ hiểu.'
  },
  668: {
    jp: '会議でみんなの意見を聞きました。',
    kana: 'かいぎでみんなのいけんをききました。',
    vi: 'Tôi đã lắng nghe ý kiến của mọi người trong cuộc họp.'
  },
  671: {
    jp: 'この辺は交通が便利で住みやすいです。',
    kana: 'このへんはこうつうがべんりですみやすいです。',
    vi: 'Khu vực quanh đây giao thông tiện lợi nên rất dễ sống.'
  },
  680: {
    jp: '毎朝ジョギングをするのが私の習慣です。',
    kana: 'まいあさジョギングをするのがわたしのしゅうかんです。',
    vi: 'Chạy bộ mỗi sáng là thói quen của tôi.'
  },
  682: {
    jp: '注文した荷物がやっと家に届きました。',
    kana: 'ちゅうもんしたにもつがやっといえにとどきました。',
    vi: 'Món hàng đã đặt cuối cùng cũng đã được giao đến nhà.'
  },
  683: {
    jp: '壊れた自転車を自転車屋さんで直してもらいました。',
    kana: 'こわれたじてんしゃをじてんしゃやさんでなおしてもらいました。',
    vi: 'Tôi đã nhờ tiệm xe đạp sửa lại chiếc xe bị hỏng.'
  },
  684: {
    jp: 'よく寝たので、足のけががすぐ治りました。',
    kana: 'よくねたので、あしのけががすぐなおりました。',
    vi: 'Vì ngủ đủ nên vết thương ở chân đã mau chóng lành lại.'
  },
  685: {
    jp: '世界中の珍しい切手を集めるのが趣味です。',
    kana: 'せかいじゅうのめずらしいきってをあつめるのがしゅみです。',
    vi: 'Sở thích của tôi là sưu tầm tem quý hiếm trên khắp thế giới.'
  },
  686: {
    jp: '信号が赤から青に変わりました。',
    kana: 'しんごうがあかからあおにかわりました。',
    vi: 'Đèn tín hiệu đã chuyển từ màu đỏ sang màu xanh.'
  },
  690: {
    jp: '分からない言葉はすぐ辞書で調べます。',
    kana: 'わからないことばはすぐじしょでしらべます。',
    vi: 'Từ nào không hiểu tôi sẽ tra ngay bằng từ điển.'
  },
  691: {
    jp: '海外へ行くときはパスポートが必要です。',
    kana: 'かいがいへいくときはパスポートがひつようです。',
    vi: 'Khi đi nước ngoài thì cần phải có hộ chiếu.'
  },
  692: {
    jp: '家族からもらった写真を大切にしています。',
    kana: 'かぞくからもらったしゃしんをたいせつにしています。',
    vi: 'Tôi rất trân trọng giữ gìn bức ảnh được gia đình tặng.'
  },
  693: {
    jp: '日本の街は夜でも安全で安心です。',
    kana: 'にほんのまちはよるでもあんぜんであんしんです。',
    vi: 'Đường phố Nhật Bản ban đêm cũng rất an toàn và yên tâm.'
  },
  696: {
    jp: '人気のレストランなので、早めに予約しましょう。',
    kana: 'にんきのレストランなので、はやめによやくしましょう。',
    vi: 'Vì là nhà hàng nổi tiếng nên hãy đặt bàn sớm đi.'
  },
  699: {
    jp: '朝9時に学校の体育館の前に集まってください。',
    kana: 'あさくずにがっこうのたいいくかんのまえにあつまってください。',
    vi: '9 giờ sáng hãy tập trung ở trước nhà thể chất của trường.'
  },
  700: {
    jp: '来月から大阪の支店で働くことが決まりました。',
    kana: 'らいげつからおおさかのしてんではたらくことがきまりました。',
    vi: 'Đã quyết định từ tháng sau tôi sẽ làm việc ở chi nhánh Osaka.'
  },
  722: {
    jp: '弟が大切にしていたコップを壊してしまいました。',
    kana: 'おとうとがたいせつにしていたコップをこわしてしまいました。',
    vi: 'Em trai tôi đã làm vỡ mất chiếc cốc mà tôi quý trọng.'
  },
  731: {
    jp: '飛行機は予定通り10時に出発しました。',
    kana: 'ひこうきはよていどおりじゅうじにしゅっぱつしました。',
    vi: 'Máy bay đã cất cánh xuất phát đúng 10 giờ theo lịch trình.'
  },
  732: {
    jp: '新幹線は午後3時に東京駅に到着します。',
    kana: 'しんかんせんはごごさんじにとうきょうえきにとうちゃくします。',
    vi: 'Tàu Shinkansen sẽ đến ga Tokyo lúc 3 giờ chiều.'
  },
  746: {
    jp: '失くしたと思っていた鍵がポケットから見つかりました。',
    kana: 'なくしたとおもっていたかぎがポケットからみつかりました。',
    vi: 'Chiếc chìa khóa tưởng mất hóa ra lại tìm thấy trong túi áo.'
  },
  751: {
    jp: '寒いので、部屋の温度を25度に変えました。',
    kana: 'さむいので、へやのおんどをにじゅうごどにかえました。',
    vi: 'Vì lạnh nên tôi đã chỉnh nhiệt độ phòng sang 25 độ.'
  },
  753: {
    jp: '店員さんがとても丁寧に説明してくれました。',
    kana: 'てんいんさんがとてもていねいにせつめいしてくれました。',
    vi: 'Nhân viên cửa hàng đã giải thích vô cùng lịch sự, tận tình.'
  }
};

const VOCAB_CONTEXT_QUESTIONS = [
  // MONDAI 3: Điền phó từ theo ngữ cảnh
  {
    tag: 'Mondai 3 • Phó từ JLPT N4',
    prompt: '4月になって、（　　　）暖かくなってきましたね。',
    sub: 'Chọn phó từ phù hợp nhất với sắc thái "thay đổi từ từ":',
    speak: '4月になって、だんだん暖かくなってきましたね。',
    speakKana: 'しがつになって、だんだんあたたかくなってきましたね。',
    vi: 'Sang tháng 4 rồi, trời dần dần trở nên ấm áp hơn nhỉ.',
    answer: 'だんだん',
    distractors: ['すっかり', 'とうとう', 'つい'],
    tip: '～てくる / ～ていく diễn tả sự biến đổi theo thời gian ➔ luôn đi cặp với だんだん (dần dần).'
  },
  {
    tag: 'Mondai 3 • Phó từ JLPT N4',
    prompt: '漢字の読み方が（　　　）覚えられなくて困っています。',
    sub: 'Chọn phó từ thường đi với phủ định mang nghĩa "mãi mà không":',
    speak: '漢字の読み方がなかなか覚えられなくて困っています。',
    speakKana: 'かんじのよみかたがなかなかおぼえられなくてこまっています。',
    vi: 'Tôi đang khổ sở vì cách đọc chữ Kanji mãi mà không nhớ nổi.',
    answer: 'なかなか',
    distractors: ['ぜひ', 'もちろん', 'そろそろ'],
    tip: 'Cấu trúc "なかなか + Vない / Khả năng phủ định" = mãi mà không thể (mẫu tủ kinh điển JLPT N4).'
  },
  {
    tag: 'Mondai 3 • Phó từ JLPT N4',
    prompt: '病院の薬を飲んだら、熱が（　　　）下がりました。',
    sub: 'Chọn từ diễn tả sự thay đổi "hoàn toàn, sạch trơn":',
    speak: '病院の薬を飲んだら、熱がすっかり下がりました。',
    speakKana: 'びょういんのくすりをのんだら、ねつがすっかりさがりました。',
    vi: 'Sau khi uống thuốc bệnh viện, cơn sốt đã hạ hoàn toàn.',
    answer: 'すっかり',
    distractors: ['だんだん', 'なかなか', 'つい'],
    tip: 'すっかり diễn tả trạng thái chuyển biến 100% (hết sạch sốt, quên sạch, khỏi hẳn).'
  },
  {
    tag: 'Mondai 3 • Phó từ JLPT N4',
    prompt: 'もう8時ですね。遅くなるので、（　　　）失礼します。',
    sub: 'Chọn từ cửa miệng khi "đã đến lúc / sắp sửa" phải về:',
    speak: 'もう8時ですね。遅くなるので、そろそろ失礼します。',
    speakKana: 'もうはちじですね。おそくなるので、そろそろしつれいします。',
    vi: 'Đã 8 giờ rồi nhỉ. Vì sắp muộn nên tôi xin phép về đây.',
    answer: 'そろそろ',
    distractors: ['もうすぐ', 'とうとう', 'やはり'],
    tip: 'Cụm chào giao tiếp chuẩn Nhật: そろそろ失礼します (đã đến lúc xin phép về).'
  },
  {
    tag: 'Mondai 3 • Phó từ JLPT N4',
    prompt: '日本へ来る機会があったら、（　　　）連絡してください。',
    sub: 'Chọn phó từ nhấn mạnh lời mời/mong muốn (+ ～てください):',
    speak: '日本へ来る機会があったら、ぜひ連絡してください。',
    speakKana: 'にほんへくるきかいがあったら、ぜひれんらくしてください。',
    vi: 'Nếu có dịp đến Nhật, nhất định hãy liên lạc cho tôi nhé.',
    answer: 'ぜひ',
    distractors: ['つい', 'とうとう', 'なかなか'],
    tip: 'ぜひ (nhất định, rất mong) luôn bắt cặp với câu cầu khiến (～てください) hoặc mong muốn (～たい).'
  },
  {
    tag: 'Mondai 3 • Phó từ JLPT N4',
    prompt: 'ダイエット中なのに、（　　　）甘いものを食べてしまった。',
    sub: 'Chọn từ diễn tả hành động "lỡ, vô tình làm ngoài ý muốn":',
    speak: 'ダイエット中なのに、つい甘いものを食べてしまった。',
    speakKana: 'ダイエットちゅうなのに、ついあまいものをたべてしまった。',
    vi: 'Đang ăn kiêng mà tôi lại lỡ ăn đồ ngọt mất rồi.',
    answer: 'つい',
    distractors: ['ぜひ', 'もちろん', '特に'],
    tip: 'つい hay đứng trước ～てしまった để nói việc mình lỡ tay/lỡ miệng làm dù biết không nên.'
  },
  {
    tag: 'Mondai 3 • Phó từ JLPT N4',
    prompt: '朝からずっと待っていた友達が、（　　　）駅に着きました。',
    sub: 'Chọn từ diễn tả kết quả "cuối cùng thì" sau thời gian chờ đợi:',
    speak: '朝からずっと待っていた友達が、とうとう駅に着きました。',
    speakKana: 'あさからずっとまっていたともだちが、とうとうえきにつきました。',
    vi: 'Người bạn mà tôi chờ suốt từ sáng cuối cùng cũng đã tới nhà ga.',
    answer: 'とうとう',
    distractors: ['そろそろ', 'もうすぐ', 'ぜひ'],
    tip: 'とうとう nhấn mạnh kết cục cuối cùng sau một quãng thời gian dài chờ đợi.'
  },
  {
    tag: 'Mondai 3 • Phó từ JLPT N4',
    prompt: 'ひらがなは（　　　）、漢字も500字ぐらい読めます。',
    sub: 'Chọn từ mang nghĩa "tất nhiên rồi" (A đã đành, B cũng...):',
    speak: 'ひらがなはもちろん、漢字も500字ぐらい読めます。',
    speakKana: 'ひらがなはもちろん、かんじもごひゃくじぐらいよめます。',
    vi: 'Hiragana thì tất nhiên rồi, chữ Kanji tôi cũng đọc được khoảng 500 chữ.',
    answer: 'もちろん',
    distractors: ['やはり', 'なかなか', 'つい'],
    tip: 'Mẫu câu kinh điển JLPT: Aはもちろん、Bも… (A thì dĩ nhiên, ngay cả B cũng...).'
  },
  {
    tag: 'Mondai 3 • Phó từ JLPT N4',
    prompt: 'いろいろ調べましたが、（　　　）電車で行くのが一番安いです。',
    sub: 'Chọn từ mang nghĩa "quả nhiên / xét cho cùng đúng là":',
    speak: 'いろいろ調べましたが、やはり電車で行くのが一番安いです。',
    speakKana: 'いろいろしらべましたが、やはりでんしゃでいくのがいちばんやすいです。',
    vi: 'Tôi đã tìm hiểu nhiều cách rồi, quả nhiên đi bằng tàu điện là rẻ nhất.',
    answer: 'やはり',
    distractors: ['つい', 'とうとう', 'もうすぐ'],
    tip: 'やはり (dạng trang trọng của やっぱり) dùng khi rút ra kết luận đúng như dự đoán ban đầu.'
  },
  {
    tag: 'Mondai 3 • Phó từ JLPT N4',
    prompt: 'どの料理もおいしいですが、（　　　）このスープがおすすめです。',
    sub: 'Chọn từ mang nghĩa "đặc biệt là":',
    speak: 'どの料理もおいしいですが、特にこのスープがおすすめです。',
    speakKana: 'どのりょうりもおいしいですが、とくにこのスープがおすすめです。',
    vi: 'Món nào cũng ngon, nhưng đặc biệt món súp này rất đáng thử.',
    answer: '特に',
    distractors: ['もちろん', 'すっかり', 'そろそろ'],
    tip: '特に (とくに = đặc biệt là) thường dùng sau khi nêu tập hợp lớn để nhấn mạnh 1 món tiêu biểu.'
  },

  // MONDAI 3: Động từ & Cặp dễ nhầm trong câu
  {
    tag: 'Mondai 3 • Cặp động từ 預ける/預かる',
    prompt: 'ホテルのフロントに大きい荷物を（　　　）、観光に出かけました。',
    sub: 'Khách gửi hành lý cho quầy lễ tân giữ → chọn động từ nào?',
    speak: 'ホテルのフロントに大きい荷物を預けて、観光に出かけました。',
    speakKana: 'ホテルのフロントにおおきいにもつをあずけて、かんこうにでかけました。',
    vi: 'Tôi gửi hành lý lớn ở quầy lễ tân khách sạn rồi đi tham quan.',
    answer: '預けて',
    distractors: ['預かって', '届けて', '拾って'],
    tip: 'Mình nhờ người khác giữ giúp (trợ từ ～に) = 預ける. Nhân viên giữ hộ khách = 預かる.'
  },
  {
    tag: 'Mondai 3 • Cặp động từ 預ける/預かる',
    prompt: '店員：「お客様、濡れた傘はこちらで（　　　）。」',
    sub: 'Nhân viên nhận giữ hộ dù cho khách → chọn động từ nào?',
    speak: 'お客様、濡れた傘はこちらでお預かりします。',
    speakKana: 'おきゃくさま、ぬれたかさはこちらでおあずかりします。',
    vi: 'Thưa quý khách, chiếc ô bị ướt này xin phép được giữ hộ ở đây ạ.',
    answer: 'お預かりします',
    distractors: ['お預けします', 'お断りします', 'お届けします'],
    tip: 'Nhân viên/bên nhận giữ hộ dùng 預かる (khiêm nhường: お預かりします).'
  },
  {
    tag: 'Mondai 3 • Động từ bối cảnh N4',
    prompt: '友達を映画に（　　　）んですが、忙しいと言われてしまいました。',
    sub: 'Chọn động từ "rủ rê, mời đi cùng":',
    speak: '友達を映画に誘ったんですが、忙しいと言われてしまいました。',
    speakKana: 'ともだちをえいがにさそったんですが、いそがしいといわれてしまいました。',
    vi: 'Tôi đã rủ bạn đi xem phim nhưng bạn lại bảo bận mất rồi.',
    answer: '誘った',
    distractors: ['断った', '謝った', '褒めた'],
    tip: 'Aを Bに 誘う = rủ A đi B (rủ bạn đi xem phim/ăn cơm/du lịch).'
  },
  {
    tag: 'Mondai 3 • Động từ bối cảnh N4',
    prompt: 'その日は大切な会議があるので、残念ですが招待を（　　　）。',
    sub: 'Chọn động từ "từ chối" lời mời:',
    speak: 'その日は大切な会議があるので、残念ですが招待を断りました。',
    speakKana: 'そのひはたいせつなかいぎがあるので、ざんねんですがしょうたいをことわりました。',
    vi: 'Hôm đó có cuộc họp quan trọng nên dù tiếc nhưng tôi đã từ chối lời mời.',
    answer: '断りました',
    distractors: ['誘いました', '紹介しました', '確認しました'],
    tip: 'Cụm hay ra thi: 誘い／招待／お願いを断る (từ chối lời rủ / lời mời / lời nhờ).'
  },
  {
    tag: 'Mondai 3 • Tự động từ vs Tha động từ',
    prompt: '昨日買ったばかりのパソコンが急に（　　　）困っています。',
    sub: 'Nhìn trợ từ 「が」 trước chỗ trống → chọn Tự động từ hay Tha động từ?',
    speak: '昨日買ったばかりのパソコンが急に壊れて困っています。',
    speakKana: 'きのうかったばかりのパソコンがきゅうにこわれてこまっています。',
    vi: 'Chiếc máy tính mới mua hôm qua đột nhiên bị hỏng nên tôi đang rất rắc rối.',
    answer: '壊れて',
    distractors: ['壊して', '直して', '変えて'],
    tip: 'Trợ từ が + diễn tả trạng thái tự nó bị hỏng ➔ Tự động từ 壊れる (không chọn 壊す có đuôi ～す).'
  },
  {
    tag: 'Mondai 3 • Tự động từ vs Tha động từ',
    prompt: '医者に診てもらったら、悪かった目がすぐ（　　　）。',
    sub: 'Mắt (trợ từ が) tự khỏi/hồi phục → chọn Tự động từ nào?',
    speak: '医者に診てもらったら、悪かった目がすぐ治りました。',
    speakKana: 'いしゃにみてもらったら、わるかっためがすぐなおりました。',
    vi: 'Nhờ bác sĩ khám giúp nên đôi mắt bị đau đã mau chóng khỏi.',
    answer: '治りました',
    distractors: ['直しました', '壊しました', '変わりました'],
    tip: '病気が治る (bệnh/vết thương khỏi, dùng 治 trong 治療 và là tự động từ); 直す dùng khi sửa đồ/lỗi.'
  },
  {
    tag: 'Mondai 3 • Động từ bối cảnh N4',
    prompt: '約束の時間に遅れたときは、まず相手によく（　　　）ほうがいいです。',
    sub: 'Đến trễ hẹn thì trước hết nên làm gì với đối phương?',
    speak: '約束の時間に遅れたときは、まず相手によく謝ったほうがいいです。',
    speakKana: 'やくそくのじかんにおくれたときは、まずあいてによくあやまったほうがいいです。',
    vi: 'Khi trễ giờ hẹn, trước hết nên xin lỗi đối phương một cách đàng hoàng.',
    answer: '謝った',
    distractors: ['叱った', '比べた', '預けた'],
    tip: '謝る (あやまる) = xin lỗi (khi mắc sai lầm). Chú ý 謝る là nhóm 1: 謝ります / 謝った.'
  },
  {
    tag: 'Mondai 3 • Động từ bối cảnh N4',
    prompt: '二つの会社の商品と値段を（　　　）、安いほうを選びました。',
    sub: 'Chọn động từ "so sánh" A và B:',
    speak: '二つの会社の商品と値段を比べて、安いほうを選びました。',
    speakKana: 'ふたつのかいしゃのしょうひんとねだんをくらべて、やすいほうをえらびました。',
    vi: 'Tôi so sánh sản phẩm và giá của hai công ty rồi chọn bên rẻ hơn.',
    answer: '比べて',
    distractors: ['調べて', '集めて', '並べて'],
    tip: 'AとBを比べる (くらべる) = so sánh hai đối tượng để chọn ra cái hơn.'
  },
  {
    tag: 'Mondai 3 • Danh từ Hán Nhật N4',
    prompt: '今日は体がだるくて熱があるので、授業を（　　　）します。',
    sub: 'Chọn danh động từ mang nghĩa "vắng mặt / nghỉ học":',
    speak: '今日は体がだるくて熱があるので、授業を欠席します。',
    speakKana: 'きょうはからだだるくてねつがあるので、じゅぎょうをけっせきします。',
    vi: 'Hôm nay người mệt và bị sốt nên tôi xin vắng buổi học.',
    answer: '欠席',
    distractors: ['出発', '確認', '紹介'],
    tip: '授業／会議を欠席する = vắng mặt ở buổi học/cuộc họp (trái nghĩa: 出席).'
  },
  {
    tag: 'Mondai 3 • Danh từ Hán Nhật N4',
    prompt: 'メールを送る前に、宛先や間違いがないかよく（　　　）してください。',
    sub: 'Chọn từ mang nghĩa "kiểm tra lại / xác nhận":',
    speak: 'メールを送る前に、宛先や間違いがないかよく確認してください。',
    speakKana: 'メールをおくるまえに、あてさきやまちがいがないかよくかくにんしてください。',
    vi: 'Trước khi gửi email, hãy xác nhận kỹ địa chỉ nhận và xem có lỗi sai không.',
    answer: '確認',
    distractors: ['案内', '招待', '用意'],
    tip: '間違いがないか確認する = xác nhận xem có sai sót gì không (câu rất hay gặp trong JLPT N4).'
  },
  {
    tag: 'Mondai 3 • Giao tiếp & Từ vựng N4',
    prompt: '初めて日本に来た先輩に、東京の有名な場所を（　　　）しました。',
    sub: 'Chọn từ "dẫn đường / hướng dẫn tham quan":',
    speak: '初めて日本に来た先輩に、東京の有名な場所を案内しました。',
    speakKana: 'はじめてにほんにきたせんぱいに、とうきょうのゆうめいなばしょをあんないしました。',
    vi: 'Tôi đã dẫn đường giới thiệu các địa điểm nổi tiếng ở Tokyo cho đàn anh mới đến Nhật lần đầu.',
    answer: '案内',
    distractors: ['紹介', '招待', '心配'],
    tip: 'Phân biệt 3 chữ dễ nhầm: 案内 (dẫn đi xem đường/địa điểm), 紹介 (giới thiệu người/quán), 招待 (mời tiệc/sự kiện).'
  },
  {
    tag: 'Mondai 3 • Giao tiếp & Từ vựng N4',
    prompt: '仕事が決まらなくて、両親にたくさん（　　　）をかけてしまいました。',
    sub: 'Cụm cố định: ～をかける mang nghĩa "làm bố mẹ lo lắng":',
    speak: '仕事が決まらなくて、両親にたくさん心配をかけてしまいました。',
    speakKana: 'しごとがきまらなくて、りょうしんにたくさんしんぱいをかけてしまいました。',
    vi: 'Vì chưa chốt được công việc nên tôi đã làm bố mẹ phải lo lắng nhiều.',
    answer: '心配',
    distractors: ['注意', '安心', '丁寧'],
    tip: 'Cụm từ cố định (collocation): 心配をかける (làm ai đó lo lắng) / 心配する.'
  },
  {
    tag: 'Mondai 3 • An toàn & Thiên tai',
    prompt: 'きのうの夜中に大きい（　　　）が起きて、部屋の本が落ちました。',
    sub: 'Từ nào đi với 「が起きる」 khiến sách rơi xuống?',
    speak: 'きのうの夜中に大きい地震が起きて、部屋の本が落ちました。',
    speakKana: 'きのうのよなかにおおきいじしんがおきて、へやのほんがおちました。',
    vi: 'Đêm qua có trận động đất lớn xảy ra làm sách trong phòng rơi xuống.',
    answer: '地震',
    distractors: ['故障', '交通', '台風'],
    tip: '地震 (じしん = động đất) đi với が起きる hoặc がある.'
  },
  {
    tag: 'Mondai 3 • Bẫy giao tiếp thực tế N4',
    prompt: 'この美術館は（　　　）が便利なので、駅から歩いて5分で行けます。',
    sub: 'Đi bộ 5 phút từ ga → nói về yếu tố gì thuận tiện?',
    speak: 'この美術館は交通が便利なので、駅から歩いて5分で行けます。',
    speakKana: 'このびじゅつかんはこうつうがべんりなので、えきからあるいてごふんでいけます。',
    vi: 'Bảo tàng mỹ thuật này giao thông thuận tiện nên đi bộ từ ga chỉ mất 5 phút.',
    answer: '交通',
    distractors: ['習慣', '予定', '経験'],
    tip: '交通が便利／不便 là cụm cố định cực kỳ hay xuất hiện trong Đọc hiểu N4 về nhà ở/địa điểm.'
  },

  // MONDAI 4: Đồng nghĩa trong câu (言い換え類義)
  {
    tag: 'Mondai 4 • Đồng nghĩa trong câu',
    prompt: 'この店の料理は【だんだん】人気が出てきました。',
    sub: 'Chọn cụm gần nghĩa nhất với 【だんだん】:',
    speak: 'この店の料理はだんだん人気が出てきました。',
    speakKana: 'このみせのりょうりはだんだんにんきがでてきました。',
    vi: 'Món ăn của quán này dần dần trở nên nổi tiếng.',
    answer: '少しずつ',
    distractors: ['一度に', 'すぐに', '全部'],
    tip: 'だんだん (dần dần) đồng nghĩa với 少しずつ (từng chút một theo thời gian).'
  },
  {
    tag: 'Mondai 4 • Đồng nghĩa trong câu',
    prompt: '試験の結果は【やはり】思った通りでした。',
    sub: 'Chọn từ gần nghĩa nhất với 【やはり】:',
    speak: '試験の結果はやはり思った通りでした。',
    speakKana: 'しけんのけっかはやはりおもったとおりでした。',
    vi: 'Kết quả kỳ thi quả nhiên đúng như những gì tôi đã nghĩ.',
    answer: 'やっぱり',
    distractors: ['ぜんぜん', 'ほとんど', 'たまに'],
    tip: 'やはり (văn viết) = やっぱり (văn nói thân mật): quả nhiên, đúng như nghĩ.'
  },
  {
    tag: 'Mondai 4 • Đồng nghĩa trong câu',
    prompt: '先生は私の作文をとても【褒めました】。',
    sub: 'Khi thầy khen bài văn của bạn nghĩa là thầy nói điều gì?',
    speak: '先生は私の作文をとても褒めました。',
    speakKana: 'せんせいはわたしのさくぶんをとてもほめました。',
    vi: 'Thầy giáo đã hết lời khen ngợi bài văn của tôi.',
    answer: 'よくできたと言いました',
    distractors: ['だめだと言いました', '間違えたと言いました', '忘れたと言いました'],
    tip: '褒める (khen ngợi) = khen làm tốt (よくできた / 素晴らしいと言う). Trái nghĩa là 叱る (mắng).'
  },
  {
    tag: 'Mondai 4 • Đồng nghĩa trong câu',
    prompt: '昨日までに部屋の【準備】は終わりました。',
    sub: 'Chọn từ gần nghĩa nhất với 【準備】:',
    speak: '昨日までに部屋の準備は終わりました。',
    speakKana: 'きのうまでにへやのじゅんびはおわりました。',
    vi: 'Việc chuẩn bị phòng đã hoàn tất trước ngày hôm qua rồi.',
    answer: '用意',
    distractors: ['片付け', '案内', '修理'],
    tip: '準備 (じゅんび) và 用意 (ようい) đều mang nghĩa chuẩn bị sẵn sàng (câu tủ Mondai 4).'
  },

  // MONDAI 5: Chọn câu dùng ĐÚNG từ (用法)
  {
    tag: 'Mondai 5 • Cách dùng từ (用法)',
    prompt: 'Từ cần kiểm tra: 【アルバイト】 — Câu nào dùng ĐÚNG?',
    sub: 'Đọc kỹ ngữ cảnh và trợ từ đi kèm để chọn câu tự nhiên nhất:',
    speak: '大学の休み時間にカフェでアルバイトをしています。',
    speakKana: 'だいがくのやすみじかんにカフェでアルバイトをしています。',
    vi: 'Tôi đang làm thêm ở quán cà phê vào thời gian rảnh ở trường đại học.',
    answer: '大学の近くのお店でアルバイトをしています。',
    distractors: [
      '昨日、母とデパートへアルバイトを買いに行きました。',
      '熱が出たので、今朝病院でアルバイトをもらいました。',
      'この問題はとてもアルバイトだから、よく考えてください。'
    ],
    tip: 'アルバイト là danh từ chỉ "việc làm thêm" ➔ đi với する / している / を探す (không mua được, không phải thuốc hay tính từ).'
  },
  {
    tag: 'Mondai 5 • Cách dùng từ (用法)',
    prompt: 'Từ cần kiểm tra: 【丁寧】 — Câu nào dùng ĐÚNG?',
    sub: '丁寧 (ていねい) là tính từ đuôi な mang nghĩa "lịch sự, cẩn thận, tỉ mỉ":',
    speak: '駅の係員はとても丁寧に道を教えてくれました。',
    speakKana: 'えきのかかりいんはとてもていねいにみちをおしえてくれました。',
    vi: 'Nhân viên nhà ga đã chỉ đường vô cùng tận tình, lịch sự cho tôi.',
    answer: '駅の係員はとても丁寧に道を教えてくれました。',
    distractors: [
      '今日は朝からとても丁寧な天気が続いています。',
      'このラーメンは値段も安くて味も丁寧ですね。',
      '電車が丁寧に出発したので、授業に間に合いました。'
    ],
    tip: '丁寧 dùng cho thái độ, cách giải thích, chữ viết (丁寧に書く / 丁寧な言葉). Không dùng cho thời tiết, mùi vị hay tốc độ tàu!'
  }
];

window.VOCAB_SENTENCES = VOCAB_SENTENCES;
window.VOCAB_CONTEXT_QUESTIONS = VOCAB_CONTEXT_QUESTIONS;
