// Toàn bộ 656 từ vựng tiếng Nhật N4
const RAW_VOCAB_CSV = `
1,Giao tiếp & ngữ pháp,だめ,だめ,dame,Không được; không ổn,だめです = không được
2,Giao tiếp & ngữ pháp,同じ,おなじ,onaji,Giống nhau,同じ + danh từ
3,Xã hội & quy định,警察,けいさつ,keisatsu,Cảnh sát,警察官 = cảnh sát viên
4,Xã hội & quy định,締め切り,しめきり,shimekiri,Hạn chót,締め切りまでに = trước hạn
5,Xã hội & quy định,規則,きそく,kisoku,Quy tắc; quy định,規則を守る = tuân thủ
6,Xã hội & quy định,立ち入り禁止,たちいりきんし,tachiirikinshi,Cấm vào,禁止 = cấm
7,Du lịch & địa điểm,旅行,りょこう,ryokō,Du lịch,旅行に行く
8,Du lịch & địa điểm,入り口,いりぐち,iriguchi,Lối vào,入り ↔ 出
9,Du lịch & địa điểm,出口,でぐち,deguchi,Lối ra,出口 = exit
10,Du lịch & địa điểm,非常口,ひじょうぐち,hijōguchi,Lối thoát hiểm,非常 = khẩn cấp
11,Mua sắm & dịch vụ,無料,むりょう,muryō,Miễn phí,有料 = có phí
12,Mua sắm & dịch vụ,割引,わりびき,waribiki,Giảm giá,割引券 = phiếu giảm
13,Ăn uống,飲み放題,のみほうだい,nomihōdai,Uống không giới hạn,～放題 = không giới hạn
14,Xã hội & quy định,使用中,しようちゅう,shiyōchū,Đang sử dụng,～中 = đang
15,Xã hội & quy định,募集中,ぼしゅうちゅう,boshūchū,Đang tuyển; đang nhận đăng ký,募集する = tuyển
16,Giao tiếp & ngữ pháp,～中,～ちゅう,～chū,Đang trong; trong lúc,使用中・会議中
17,Giao tiếp & ngữ pháp,どういう,どういう,dōiu,Loại nào; nghĩa là gì,どういう意味 = nghĩa gì
18,Giao tiếp & ngữ pháp,いくら～ても,いくら～ても,ikura～temo,Dù bao nhiêu... vẫn,いくら食べても
19,Giao tiếp & ngữ pháp,あと,あと,ato,Sau; còn lại,～たあとで = sau khi
20,Giao tiếp & ngữ pháp,～ほど,～ほど,～hodo,Khoảng; đến mức; càng,1時間ほど = khoảng 1 giờ
21,Giao thông & an toàn,駐車違反,ちゅうしゃいはん,chūshaihan,Vi phạm đỗ xe,駐車 = đỗ xe
22,Sinh hoạt & thao tác,歯を磨きます,はをみがきます,haomigakimasu,Đánh răng,磨く = đánh bóng/chải
23,Sinh hoạt & thao tác,組み立てます,くみたてます,kumitatemasu,Lắp ráp,家具を組み立てる
24,Sinh hoạt & thao tác,降ります,おります,orimasu,Xuống xe; đi xuống,電車を降りる
25,Sinh hoạt & thao tác,忘れ物に気がつきます,わすれものにきがつきます,wasuremononikigatsukimasu,Phát hiện bỏ quên đồ,気がつく = nhận ra
26,Ăn uống,醤油をつけます,しょうゆをつけます,shōyuotsukemasu,Chấm nước tương,つける = chấm/gắn
27,Sinh hoạt & thao tác,スーツケースが見つかります,スーツケースがみつかります,sūtsukēsugamitsukarimasu,Tìm thấy vali,見つかる = được tìm thấy
28,Giao tiếp & ngữ pháp,質問します,しつもんします,shitsumonshimasu,Đặt câu hỏi,質問に答える
29,Sinh hoạt & thao tác,傘をさします,かさをさします,kasaosashimasu,Che ô; giương dù,傘を差す
30,Thể thao & hoạt động,スポーツクラブ,スポーツクラブ,supōtsu kurabu,Câu lạc bộ thể thao,クラブ = câu lạc bộ
31,Sinh hoạt & thao tác,説明書,せつめいしょ,setsumeisho,Sách hướng dẫn,説明 = giải thích
32,Sinh hoạt & thao tác,矢印,やじるし,yajirushi,Mũi tên chỉ hướng,矢 = mũi tên
33,Màu sắc & miêu tả,黒,くろ,kuro,Màu đen,黒い = đen
34,Màu sắc & miêu tả,赤,あか,aka,Màu đỏ,赤い = đỏ
35,Màu sắc & miêu tả,マフラー,マフラー,mafurā,Khăn quàng cổ,赤いマフラー
36,Màu sắc & miêu tả,青,あお,ao,Màu xanh dương,青い = xanh
37,Màu sắc & miêu tả,黄色,きいろ,kiiro,Màu vàng,黄色い = vàng
38,Màu sắc & miêu tả,茶色,ちゃいろ,chairo,Màu nâu,茶 = trà
39,Ăn uống,醤油,しょうゆ,shōyu,Nước tương,しょうゆをつける
40,Giao tiếp & ngữ pháp,お客さん,おきゃくさん,okyakusan,Khách hàng; khách,お客様 trang trọng hơn
41,Thời gian,昨夜,ゆうべ,yūbe,Tối qua,昨夜 = ゆうべ
42,Thời gian,さっき,さっき,sakki,Vừa nãy,さっきまで = đến vừa nãy
43,Văn hóa & giáo dục,茶道,さどう,sadō,Trà đạo,"道 = đạo, con đường"
44,Văn hóa & giáo dục,お茶をたてます,おちゃをたてます,ochaotatemasu,Pha trà theo trà đạo,お茶を点てる
45,Sinh hoạt & thao tác,乗せます,のせます,nosemasu,Đặt lên; cho lên xe,乗る (tự lên)
46,Giao tiếp & ngữ pháp,これでいいですか,これでいいですか,koredeiidesuka,Như thế này được chưa?,これで = với cái này
47,Giao tiếp & ngữ pháp,いかがですか,いかがですか,ikagadesuka,Thế nào ạ?; bạn dùng không?,どうですか lịch sự
48,Ăn uống,苦い,にがい,nigai,Đắng,苦いコーヒー
49,Thiên nhiên & môi trường,花が咲きます,はながさきます,hanagasakimasu,Hoa nở,咲く = nở
50,Màu sắc & miêu tả,色が変わります,いろがかわります,irogakawarimasu,Màu sắc thay đổi,変わる = thay đổi
51,Giao tiếp & ngữ pháp,態度,たいど,taido,Thái độ,態度が悪い
52,Cảm xúc & tình trạng,困ります,こまります,komarimasu,Gặp khó khăn,困った = rắc rối
53,Sinh hoạt & thao tác,丸をつけます,まるをつけます,maruotsukemasu,Khoanh tròn; đánh dấu tròn,丸 = vòng tròn
54,Sức khỏe & y tế,病気が治ります,びょうきがなおります,byōkiganaorimasu,Khỏi bệnh,治る = khỏi
55,Sinh hoạt & thao tác,故障が直ります,こしょうがなおります,koshōganaorimasu,Thiết bị được sửa xong,直る = sửa xong
56,Công nghệ & thông tin,クリックします,クリックします,kurikkushimasu,Nhấp chuột,クリック = click
57,Công nghệ & thông tin,入力します,にゅうりょくします,nyūryokushimasu,Nhập dữ liệu,入力 = input
58,Giao tiếp & ngữ pháp,正しい,ただしい,tadashii,Đúng; chính xác,正しい答え
59,Du lịch & địa điểm,島,しま,shima,Hòn đảo,島国 = đảo quốc
60,Du lịch & địa điểm,近所,きんじょ,kinjo,Khu lân cận,近所の人
61,Du lịch & địa điểm,屋上,おくじょう,okujō,Sân thượng,屋根 = mái nhà
62,Du lịch & địa điểm,海外,かいがい,kaigai,Nước ngoài,海外旅行
63,Thể thao & hoạt động,山登り,やまのぼり,yamanobori,Leo núi,山に登る
64,Văn hóa & giáo dục,歴史,れきし,rekishi,Lịch sử,歴史を勉強する
65,Công nghệ & thông tin,機械,きかい,kikai,Máy móc,機械が多い
66,Xã hội & quy định,許可,きょか,kyoka,Sự cho phép,許可をもらう
67,Văn hóa & giáo dục,ふりがな,ふりがな,furigana,Phiên âm kana trên Kanji,漢字の上にふりがな
68,Công nghệ & thông tin,設備,せつび,setsubi,Trang thiết bị; cơ sở vật chất,設備が整う
69,Sinh hoạt & thao tác,レバー,レバー,rebā,Cần gạt,レバーを引く
70,Đồ dùng & gia đình,カーテン,カーテン,kāten,Rèm cửa,カーテンを閉める
71,Đồ dùng & gia đình,炊飯器,すいはんき,suihanki,Nồi cơm điện,ご飯を炊く
72,Thời gian,昔,むかし,mukashi,Ngày xưa,昔々 = ngày xửa ngày xưa
73,Giao tiếp & ngữ pháp,これで終わりましょう,これでおわりましょう,koredeowarimashō,Đến đây kết thúc nhé,終わる = kết thúc
74,Du lịch & địa điểm,旅行会社,りょこうがいしゃ,ryokōgaisha,Công ty du lịch,会社 = công ty
75,Du lịch & địa điểm,スキー場,スキーじょう,sukījō,Khu trượt tuyết,～場 = địa điểm
76,Thời gian,過ぎます,すぎます,sugimasu,Quá; trôi qua,3時を過ぎる
77,Công việc & học tập,仕事に慣れます,しごとになれます,shigotoninaremasu,Quen với công việc,慣れる = quen
78,Ăn uống,食べ物が腐ります,たべものがくさります,tabemonogakusarimasu,"Đồ ăn bị hỏng, ôi thiu",腐る = thiu
79,Khoa học & xã hội,宇宙,うちゅう,uchū,Vũ trụ,宇宙飛行士
80,Văn hóa & giáo dục,曲,きょく,kyoku,Bản nhạc,好きな曲
81,Thời gian,毎週,まいしゅう,maishū,Hằng tuần,毎日 = hằng ngày
82,Thời gian,毎年,まいとし,maitoshi,Hằng năm,まいねん cũng dùng
83,Giao tiếp & ngữ pháp,お客様,おきゃくさま,okyakusama,Quý khách,お客さん lịch sự hơn
84,Thể thao & hoạt động,水泳,すいえい,suiei,Bơi lội,水泳をする
85,Thể thao & hoạt động,チャレンジします,チャレンジします,charenjishimasu,"Thử thách, thử sức",～にチャレンジする
86,Cảm xúc & tình trạng,気持ち,きもち,kimochi,Cảm giác; tâm trạng,気持ちがいい
87,Thời gian,この頃,このごろ,konogoro,Dạo gần đây,最近 = gần đây
88,Thời gian,やっと,やっと,yatto,Cuối cùng cũng,やっとできた
89,Giao tiếp & ngữ pháp,かなり,かなり,kanari,Khá; tương đối nhiều,かなり難しい
90,Giao tiếp & ngữ pháp,絶対に,ぜったいに,zettaini,Tuyệt đối; chắc chắn,絶対に忘れない
91,Giao tiếp & ngữ pháp,必ず,かならず,kanarazu,Nhất định; chắc chắn,必ず来てください
92,Giao tiếp & ngữ pháp,上手に,じょうずに,jōzuni,Một cách khéo léo,上手に話す
93,Giao tiếp & ngữ pháp,できるだけ,できるだけ,dekirudake,Cố gắng hết mức có thể,できるだけ早く
94,Giao tiếp & ngữ pháp,ほとんど,ほとんど,hotondo,Hầu hết; gần như,ほとんどない
95,Sinh hoạt & thao tác,行います,おこないます,okonaimasu,Tiến hành; tổ chức,会議を行う
96,Kinh tế & thương mại,輸出します,ゆしゅつします,yushutsushimasu,Xuất khẩu,輸出 ↔ 輸入
97,Kinh tế & thương mại,輸入します,ゆにゅうします,yunyūshimasu,Nhập khẩu,輸入 ↔ 輸出
98,Công việc & học tập,翻訳します,ほんやくします,hon'yakushimasu,Biên dịch,通訳 = phiên dịch
99,Khoa học & xã hội,発明します,はつめいします,hatsumeishimasu,Phát minh,電球を発明する
100,Khoa học & xã hội,発見します,はっけんします,hakkenshimasu,Phát hiện; khám phá,発見 ↔ 発明
101,Văn hóa & giáo dục,作品,さくひん,sakuhin,Tác phẩm,芸術作品
102,Ăn uống,米,こめ,kome,Gạo,ご飯 = cơm chín
103,Cơ thể & sức khỏe,顔,かお,kao,Khuôn mặt,顔を洗う
104,Ăn uống,インスタントラーメン,インスタントラーメン,insutanto rāmen,Mì ăn liền,インスタント = tức thì
105,Giao tiếp & xã hội,デート,デート,dēto,Hẹn hò,デートする
106,Xã hội & quy định,泥棒,どろぼう,dorobō,Kẻ trộm,泥棒に入られる
107,Du lịch & địa điểm,景観,けいかん,keikan,Cảnh quan,景色 = phong cảnh
108,Khoa học & xã hội,世界,せかい,sekai,Thế giới,世界中 = toàn thế giới
109,Giao tiếp & ngữ pháp,よかったですね,よかったですね,yokattadesune,Tốt quá nhỉ; thật may,よかった = may quá
110,Giao tiếp & ngữ pháp,皆様,みなさま,minasama,Quý vị; mọi người,みなさん trang trọng hơn
111,Thiên nhiên & môi trường,家が焼けます,いえがやけます,iegayakemasu,Nhà bị cháy,焼ける = bị cháy
112,Du lịch & địa điểm,世界遺産,せかいいさん,sekaiisan,Di sản thế giới,遺産 = di sản
113,Màu sắc & miêu tả,金色,きんいろ,kin'iro,Màu vàng kim,金 = vàng
114,Màu sắc & miêu tả,美しい,うつくしい,utsukushii,Đẹp (trang trọng),きれい = đẹp
115,Giao tiếp & ngữ pháp,その後,そのあと,sonoato,Sau đó,そのご cũng đọc được
116,Giao tiếp & ngữ pháp,～の一つ,～のひとつ,～nohitotsu,Một trong những...,日本の一つ
117,Thể thao & hoạt động,旅行に参加します,りょこうにさんかします,ryokōnisankashimasu,Tham gia chuyến du lịch,参加 = tham gia
118,Sinh hoạt & thao tác,育てます,そだてます,sodatemasu,Nuôi dưỡng; trồng,子供を育てる
119,Sinh hoạt & thao tác,運びます,はこびます,hakobimasu,Vận chuyển; bê,荷物を運ぶ
120,Sức khỏe & y tế,入院します,にゅういんします,nyūinshimasu,Nhập viện,入 ↔ 退
121,Sức khỏe & y tế,退院します,たいいんします,taiinshimasu,Xuất viện,入院 ↔ 退院
122,Công nghệ & thông tin,電源を入れます,でんげんをいれます,dengen o iremasu,Bật nguồn,入れる ↔ 切る
123,Công nghệ & thông tin,電源を切ります,でんげんをきります,dengen o kirimasu,Tắt nguồn,切る = ngắt
124,Sinh hoạt & thao tác,鍵をかけます,かぎをかけます,kagiokakemasu,Khóa cửa,鍵 = chìa/khóa
125,Giao tiếp & xã hội,嘘をつきます,うそをつきます,usootsukimasu,Nói dối,嘘 = lời nói dối
126,Cảm xúc & tình trạng,気持ちがいい,きもちがいい,kimochigaii,Dễ chịu,いい ↔ 悪い
127,Cảm xúc & tình trạng,気持ちが悪い,きもちがわるい,kimochigawarui,Khó chịu; buồn nôn,気持ちがいい đối nghĩa
128,Gia đình & con người,赤ちゃん,あかちゃん,akachan,Em bé,赤 = đỏ (tên gọi truyền thống)
129,Văn hóa & giáo dục,小学校,しょうがっこう,shōgakkō,Trường tiểu học,小学生 = học sinh tiểu học
130,Du lịch & địa điểm,駅前,えきまえ,ekimae,Trước nhà ga,駅 + 前
131,Du lịch & địa điểm,海岸,かいがん,kaigan,Bờ biển,海 = biển
132,Du lịch & địa điểm,工場,こうじょう,kōjō,Nhà máy,工 = công nghiệp
133,Đồ dùng & gia đình,指輪,ゆびわ,yubiwa,Nhẫn đeo tay,指 = ngón tay
134,Công nghệ & thông tin,電源,でんげん,dengen,Nguồn điện,電 = điện
135,Văn hóa & giáo dục,保育園,ほいくえん,hoikuen,"Nhà trẻ, trường mầm non",保育 = chăm trẻ
136,Sức khỏe & y tế,健康,けんこう,kenkō,Sức khỏe,健康にいい
137,Giao tiếp & xã hội,お先に失礼します,おさきにしつれいします,osakinishitsureishimasu,Xin phép về trước,Nói khi rời chỗ làm
138,Công việc & học tập,回覧,かいらん,kairan,Chuyển tài liệu để mọi người đọc,回覧板 = bảng thông báo luân chuyển
139,Sinh hoạt & thao tác,整理します,せいりします,seirishimasu,Sắp xếp; dọn gọn,整理整頓
140,Sinh hoạt & thao tác,方法,ほうほう,hōhō,Phương pháp,～する方法
141,Giao tiếp & ngữ pháp,～という,～という,～toiu,Được gọi là; rằng,～という人
142,Giao tiếp & ngữ pháp,きちんと,きちんと,kichinto,Chỉn chu; đúng cách,きちんと片付ける
143,Giao tiếp & ngữ pháp,質問に答えます,しつもんにこたえます,shitsumonnikotaemasu,Trả lời câu hỏi,答える = trả lời
144,Thiên nhiên & môi trường,ビルが倒れます,ビルがたおれます,birugataoremasu,Tòa nhà bị đổ,倒れる = đổ/gục
145,Giao thông & an toàn,道を通ります,みちをとおります,michiotoorimasu,Đi qua con đường,通る = đi qua
146,Cơ thể & sức khỏe,死にます,しにます,shinimasu,Chết,死ぬ = chết
147,Cảm xúc & tình trạng,びっくりします,びっくりします,bikkurishimasu,"Ngạc nhiên, giật mình",びっくりした
148,Cảm xúc & tình trạng,がっかりします,がっかりします,gakkarishimasu,Thất vọng,期待と違う
149,Cảm xúc & tình trạng,安心します,あんしんします,anshinshimasu,Yên tâm,安心 ↔ 心配
150,Giao tiếp & xã hội,喧嘩します,けんかします,kenkashimasu,Cãi nhau; đánh nhau,けんかをする
151,Gia đình & con người,離婚します,りこんします,rikonshimasu,Ly hôn,結婚 ↔ 離婚
152,Cơ thể & sức khỏe,太ります,ふとります,futorimasu,Tăng cân,太る ↔ 痩せる
153,Cơ thể & sức khỏe,痩せます,やせます,yasemasu,Gầy đi; giảm cân,痩せる ↔ 太る
154,Màu sắc & miêu tả,複雑,ふくざつ,fukuzatsu,Phức tạp,簡単 ↔ 複雑
155,Màu sắc & miêu tả,硬い,かたい,katai,Cứng,柔らかい đối nghĩa
156,Màu sắc & miêu tả,柔らかい,やわらかい,yawarakai,Mềm,硬い đối nghĩa
157,Màu sắc & miêu tả,汚い,きたない,kitanai,Bẩn,きれい đối nghĩa
158,Cảm xúc & tình trạng,嬉しい,うれしい,ureshii,Vui sướng,うれしい知らせ
159,Cảm xúc & tình trạng,悲しい,かなしい,kanashii,Buồn,悲しい話
160,Cảm xúc & tình trạng,恥ずかしい,はずかしい,hazukashii,Xấu hổ; ngượng,恥ずかしくなる
161,Khoa học & xã hội,首相,しゅしょう,shushō,Thủ tướng,大統領 khác thủ tướng
162,Cảm xúc & tình trạng,自信,じしん,jishin,Sự tự tin,自信がある
163,Thiên nhiên & môi trường,津波,つなみ,tsunami,Sóng thần,津波警報
164,Thiên nhiên & môi trường,台風,たいふう,taifū,Bão,台風が来る
165,Thiên nhiên & môi trường,雷,かみなり,kaminari,Sấm sét,雷が鳴る
166,Khoa học & xã hội,自己,じこ,jiko,Bản thân; tự thân,自己紹介 = tự giới thiệu
167,Giao tiếp & xã hội,お見合い,おみあい,omiai,Xem mắt,お見合いをする
168,Công nghệ & thông tin,操作,そうさ,sōsa,Thao tác; vận hành,機械を操作する
169,Du lịch & địa điểm,会場,かいじょう,kaijō,Địa điểm tổ chức,試験会場
170,Sinh hoạt & dịch vụ,電気代,でんきだい,denkidai,Tiền điện,～代 = tiền phí
171,Sinh hoạt & dịch vụ,水道代,すいどうだい,suidōdai,Tiền nước,水道 = nước máy
172,Đồ dùng & gia đình,ガス台,ガスだい,gasudai,Bếp gas,ガスコンロ tương tự
173,Giao tiếp & ngữ pháp,～屋,～や,～ya,Tiệm; người làm nghề,本屋 = hiệu sách
174,Du lịch & địa điểm,フロント,フロント,furonto,Quầy lễ tân,Khách sạn
175,Đồ dùng & gia đình,石鹸,せっけん,sekken,Xà phòng,石鹸で洗う
176,Giao tiếp & xã hội,お疲れ様でした,おつかれさまでした,otsukaresamadeshita,Bạn đã vất vả rồi; cảm ơn công sức,Dùng sau công việc
177,Giao thông & an toàn,トラック,トラック,torakku,Xe tải,トラック運転手
178,Giao thông & an toàn,ぶつかります,ぶつかります,butsukarimasu,Va chạm,車にぶつかる
179,Thời gian,途中で,とちゅうで,tochūde,Giữa đường; giữa chừng,途中 = trên đường
180,Sinh hoạt & thao tác,数えます,かぞえます,kazoemasu,Đếm,数 = số
181,Sinh hoạt & thao tác,確かめます,たしかめます,tashikamemasu,Xác nhận; kiểm tra,確認する tương tự
182,Mua sắm & dịch vụ,サイズが合います,サイズがあいます,saizugaaimasu,Kích cỡ vừa,サイズが合わない
183,Giao thông & an toàn,出発します,しゅっぱつします,shuppatsushimasu,Khởi hành,出発 ↔ 到着
184,Giao thông & an toàn,到着します,とうちゃくします,tōchakushimasu,Đến nơi,到着 ↔ 出発
185,Cơ thể & sức khỏe,酔います,よいます,yoimasu,Say rượu; say xe,車に酔う
186,Giao tiếp & ngữ pháp,うまくいきます,うまくいきます,umakuikimasu,Diễn ra suôn sẻ,うまくいった
187,Giao tiếp & xã hội,相談します,そうだんします,sōdanshimasu,Trao đổi; xin tư vấn,先生に相談する
188,Thiên nhiên & môi trường,天気予報,てんきよほう,tenkiyohō,Dự báo thời tiết,天気 = thời tiết
189,Văn hóa & xã hội,忘年会,ぼうねんかい,bōnenkai,Tiệc cuối năm,忘年 = quên năm cũ
190,Văn hóa & xã hội,新年会,しんねんかい,shinnenkai,Tiệc đầu năm,新年 = năm mới
191,Công việc & học tập,発表会,はっぴょうかい,happyōkai,Buổi trình diễn/báo cáo,発表する
192,Thể thao & hoạt động,大会,たいかい,taikai,Đại hội; giải đấu,スポーツ大会
193,Thể thao & hoạt động,マラソン,マラソン,marason,Chạy marathon,マラソン大会
194,Thể thao & hoạt động,コンテスト,コンテスト,kontesuto,Cuộc thi,スピーチコンテスト
195,Công việc & học tập,表,ひょう,hyō,Bảng; biểu,表を見る
196,Công việc & học tập,間違い,まちがい,machigai,"Lỗi, sai sót",間違える = làm sai
197,Thời gian,最初,さいしょ,saisho,Đầu tiên,最後 đối nghĩa
198,Cơ thể & sức khỏe,傷,きず,kizu,Vết thương; vết xước,傷がつく
199,Đồ dùng & gia đình,ズボン,ズボン,zubon,Quần dài,ズボンをはく
200,Gia đình & con người,お年寄り,おとしより,otoshiyori,Người cao tuổi,年寄り = người già
201,Mua sắm & dịch vụ,長さ,ながさ,nagasa,Chiều dài,長い → 長さ
202,Mua sắm & dịch vụ,重さ,おもさ,omosa,Cân nặng; độ nặng,重い → 重さ
203,Mua sắm & dịch vụ,高さ,たかさ,takasa,Chiều cao,高い → 高さ
204,Mua sắm & dịch vụ,大きさ,おおきさ,ookisa,Kích thước; độ lớn,大きい → 大きさ
205,Đếm & định lượng,～便,～びん,～bin,Chuyến; bưu kiện; đường vận chuyển,航空便
206,Đếm & định lượng,何個,なんこ,nanko,Bao nhiêu cái,～個 đồ vật nhỏ
207,Đếm & định lượng,何本,なんぼん,nanbon,Bao nhiêu vật dài,～本 đồ thon dài
208,Đếm & định lượng,何杯,なんばい,nanbai,Bao nhiêu cốc/chén,～杯 đồ uống
209,Đếm & định lượng,グラム,グラム,guramu,Gam,100グラム
210,Đếm & định lượng,センチ,センチ,senchi,Xăng-ti-mét,10センチ
211,Đếm & định lượng,以上,いじょう,ijō,Trở lên; hơn hoặc bằng,18歳以上
212,Giao tiếp & ngữ pháp,どうでしょうか,どうでしょうか,dōdeshōka,Thế nào ạ? (đề nghị),どうですか lịch sự
213,Công việc & học tập,テスト,テスト,tesuto,Bài kiểm tra,テストを受ける
214,Ăn uống,バイキング,バイキング,baikingu,Buffet tự chọn,食べ放題
215,Công việc & học tập,成績,せいせき,seiseki,Thành tích; điểm số,成績がいい
216,Kính ngữ,いらっしゃいます,いらっしゃいます,irasshaimasu,Đến; đi; ở (kính ngữ),行く・来る・いる
217,Giao tiếp & ngữ pháp,様子,ようす,yōsu,Tình hình; dáng vẻ,様子を見る
218,Kính ngữ,いただきます,いただきます,itadakimasu,Nhận; ăn/uống (khiêm nhường),もらう・食べる
219,Kính ngữ,くださいます,くださいます,kudasaimasu,Cho (kính ngữ),くれる kính ngữ
220,Giao tiếp & xã hội,やります,やります,yarimasu,Làm; cho (ít trang trọng),やる = làm
221,Giao tiếp & xã hội,あげます,あげます,agemasu,"Cho, tặng",あげる ↔ もらう
222,Sinh hoạt & thao tác,下げます,さげます,sagemasu,Hạ xuống; mang xuống,上げる ↔ 下げる
223,Giao tiếp & xã hội,親切にします,しんせつにします,shinsetsunishimasu,Đối xử tử tế,親切 = tốt bụng
224,Màu sắc & miêu tả,可愛い,かわいい,kawaii,Dễ thương,かわいい赤ちゃん
225,Màu sắc & miêu tả,珍しい,めずらしい,mezurashii,Hiếm; lạ,珍しい花
226,Văn hóa & xã hội,お祝いをします,おいわいをします,oiwaioshimasu,Chúc mừng; tổ chức mừng,お祝い = mừng
227,Văn hóa & xã hội,お年玉,おとしだま,otoshidama,Tiền mừng tuổi,お正月
228,Sức khỏe & y tế,お見舞い,おみまい,omimai,Thăm người bệnh; quà thăm,お見舞いに行く
229,Giao tiếp & ngữ pháp,興味があります,きょうみがあります,kyōmigaarimasu,Có hứng thú,～に興味がある
230,Giao tiếp & ngữ pháp,本当は,ほんとうは,hontōha,Thật ra thì,本当 = sự thật
231,Công nghệ & thông tin,情報,じょうほう,jōhō,Thông tin,情報を集める
232,Văn hóa & giáo dục,発音,はつおん,hatsuon,Phát âm,発音を練習する
233,Đồ dùng & gia đình,おもちゃ,おもちゃ,omocha,Đồ chơi,子供のおもちゃ
234,Văn hóa & giáo dục,絵本,えほん,ehon,Sách tranh,子供の絵本
235,Đồ dùng & gia đình,シャッター,シャッター,shattā,Cửa cuốn; màn trập,シャッターを閉める
236,Văn hóa & giáo dục,絵はがき,えはがき,ehagaki,Bưu thiếp hình,絵 = tranh
237,Giao tiếp & ngữ pháp,反対,はんたい,hantai,Phản đối; ngược lại,賛成 ↔ 反対
238,Đồ dùng & gia đình,靴下,くつした,kutsushita,"Tất, vớ",靴 + 下
239,Đồ dùng & gia đình,手袋,てぶくろ,tebukuro,Găng tay,手 = tay
240,Đồ dùng & gia đình,暖房,だんぼう,danbō,Sưởi ấm; hệ thống sưởi,暖房 ↔ 冷房
241,Đồ dùng & gia đình,冷房,れいぼう,reibō,Điều hòa làm mát,暖房 ↔ 冷房
242,Thiên nhiên & môi trường,温度,おんど,ondo,Nhiệt độ,温度を下げる
243,Gia đình & con người,孫,まご,mago,Cháu (của ông bà),孫がいる
244,Gia đình & con người,おじさん,おじさん,ojisan,Chú; bác trai; người đàn ông trung niên,おじいさん = ông
245,Gia đình & con người,おばさん,おばさん,obasan,Cô; dì; bác gái,おばあさん = bà
246,Công việc & học tập,管理人,かんりにん,kanrinin,Người quản lý; quản gia tòa nhà,管理 = quản lý
247,Giao tiếp & ngữ pháp,一言,ひとこと,hitokoto,Một lời; vài lời,一言お願いします
248,Đếm & định lượng,二人,ふたり,futari,Hai người,ひとり・ふたり
249,Giao tiếp & xã hội,どうぞお幸せに,どうぞおしあわせに,dōzooshiawaseni,Chúc hạnh phúc,幸せ = hạnh phúc
250,Thời gian,この間,このあいだ,konoaida,Hôm trước; khoảng thời gian vừa qua,この間会った
251,Đếm & định lượng,～ずつ,～ずつ,～zutsu,Mỗi; từng... một,一人ずつ
252,Sinh hoạt & thao tác,包みます,つつみます,tsutsumimasu,Gói; bọc,プレゼントを包む
253,Sinh hoạt & thao tác,沸かします,わかします,wakashimasu,Đun sôi,お湯を沸かす
254,Ăn uống,混ぜます,まぜます,mazemasu,Trộn,よく混ぜる
255,Công việc & học tập,計算します,けいさんします,keisanshimasu,Tính toán,計算機
256,Sinh hoạt & thao tác,並びます,ならびます,narabimasu,Xếp hàng,列に並ぶ
257,Màu sắc & miêu tả,丈夫,じょうぶ,jōbu,Bền chắc; khỏe,丈夫なかばん
258,Du lịch & địa điểm,アパート,アパート,apāto,Căn hộ cho thuê,アパートに住む
259,Khoa học & xã hội,弁護士,べんごし,bengoshi,Luật sư,法律 = pháp luật
260,Gia đình & con người,子供たち,こどもたち,kodomotachi,Những đứa trẻ,～たち số nhiều
261,Thiên nhiên & môi trường,自然,しぜん,shizen,Tự nhiên; thiên nhiên,自然が豊か
262,Văn hóa & giáo dục,教育,きょういく,kyōiku,Giáo dục,教育制度
263,Văn hóa & giáo dục,文化,ぶんか,bunka,Văn hóa,日本文化
264,Khoa học & xã hội,社会,しゃかい,shakai,Xã hội,社会問題
265,Khoa học & xã hội,政治,せいじ,seiji,Chính trị,政治家
266,Khoa học & xã hội,戦争,せんそう,sensō,Chiến tranh,戦争と平和
267,Công việc & học tập,目的,もくてき,mokuteki,Mục đích,目的は何ですか
268,Công việc & học tập,論文,ろんぶん,ronbun,Luận văn; bài nghiên cứu,論文を書く
269,Cảm xúc & tình trạng,楽しみ,たのしみ,tanoshimi,Niềm vui; điều mong chờ,楽しみにする
270,Đồ dùng & gia đình,ミキサー,ミキサー,mikisā,Máy xay; máy trộn,ミキサーを使う
271,Thời gian,夜間,やかん,yakan,Ban đêm (trong giờ ban đêm),夜間学校
272,Đồ dùng & gia đình,栓抜き,せんぬき,sennuki,Dụng cụ mở nắp chai,栓 = nút
273,Đồ dùng & gia đình,缶切り,かんきり,kankiri,Đồ khui hộp,"缶 = lon, hộp"
274,Ăn uống,缶詰,かんづめ,kanzume,Đồ hộp,魚の缶詰
275,Đồ dùng & gia đình,風呂敷,ふろしき,furoshiki,Khăn vuông gói đồ,風呂敷で包む
276,Sức khỏe & y tế,体温計,たいおんけい,taionkei,Nhiệt kế đo thân nhiệt,体温 = nhiệt độ cơ thể
277,Sinh hoạt & thao tác,材料,ざいりょう,zairyō,Nguyên liệu; vật liệu,料理の材料
278,Giao tiếp & ngữ pháp,一生懸命,いっしょうけんめい,isshōkenmei,Hết sức; chăm chỉ,一生懸命勉強する
279,Công việc & học tập,ボーナスが出ます,ボーナスがでます,bōnasu ga demasu,"Được thưởng, có thưởng",ボーナス = tiền thưởng
280,Đếm & định lượng,半分,はんぶん,hanbun,Một nửa,半分に切る
281,Giao tiếp & ngữ pháp,なぜ,なぜ,naze,Tại sao,どうして tương đương
282,Đếm & định lượng,どのくらい,どのくらい,donokurai,Bao lâu; bao nhiêu,どのくらいかかる
283,Thời gian,間に合う,まにあう,maniau,Kịp giờ,授業に間に合う
284,Kinh tế & thương mại,輸出が増えます,ゆしゅつがふえます,yushutsugafuemasu,Xuất khẩu tăng,増える ↔ 減る
285,Kinh tế & thương mại,輸出が減ります,ゆしゅつがへります,yushutsugaherimasu,Xuất khẩu giảm,増える ↔ 減る
286,Kinh tế & thương mại,値段が上がります,ねだんがあがります,nedangaagarimasu,Giá tăng,上がる ↔ 下がる
287,Kinh tế & thương mại,値段が下がります,ねだんがさがります,nedangasagarimasu,Giá giảm,上がる ↔ 下がる
288,Sinh hoạt & thao tác,紐が切れます,ひもがきれます,himogakiremasu,Dây bị đứt,切れる = đứt
289,Sinh hoạt & thao tác,ボタンが取れます,ボタンがとれます,botangatoremasu,Nút áo bị tuột,"取れる = rơi, bung"
290,Sinh hoạt & thao tác,荷物が落ちます,にもつがおちます,nimotsugaochimasu,Hành lý rơi xuống,落ちる = rơi
291,Sinh hoạt & thao tác,なくなります,なくなります,nakunarimasu,Hết; biến mất,なくなる = không còn
292,Ăn uống,まずい,まずい,mazui,Dở; không ngon,おいしい đối nghĩa
293,Cảm xúc & tình trạng,つまらない,つまらない,tsumaranai,Nhàm chán,おもしろい đối nghĩa
294,Màu sắc & miêu tả,優しい,やさしい,yasashii,"Hiền, dịu dàng",優しい人
295,Giao thông & an toàn,ガソリン,ガソリン,gasorin,Xăng,ガソリンスタンド
296,Giao tiếp & ngữ pháp,～費,～ひ,～hi,Chi phí; phí,交通費 = phí đi lại
297,Công việc & học tập,パンフレット,パンフレット,panfuretto,Tờ gấp giới thiệu,資料 tương tự
298,Cảm xúc & tình trạng,泣きます,なきます,nakimasu,Khóc,泣く ↔ 笑う
299,Cảm xúc & tình trạng,笑います,わらいます,waraimasu,Cười,泣く ↔ 笑う
300,Cơ thể & sức khỏe,眠ります,ねむります,nemurimasu,Ngủ,眠る = chìm vào giấc ngủ
301,Sinh hoạt & thao tác,乾きます,かわきます,kawakimasu,Khô,洗濯物が乾く
302,Sinh hoạt & thao tác,濡れます,ぬれます,nuremasu,Bị ướt,乾く đối nghĩa
303,Giao thông & an toàn,滑ります,すべります,suberimasu,Trượt; trơn trượt,道が滑る
304,Giao thông & an toàn,事故が起きます,じこがおきます,jikogaokimasu,Xảy ra tai nạn,起きる = xảy ra
305,Sinh hoạt & thao tác,調節します,ちょうせつします,chōsetsushimasu,Điều chỉnh,温度を調節する
306,Giao thông & an toàn,危険,きけん,kiken,Nguy hiểm,危険 ↔ 安全
307,Màu sắc & miêu tả,濃い,こい,koi,Đậm; đặc,薄い = nhạt
308,Thiên nhiên & môi trường,空気,くうき,kūki,Không khí,空気がきれい
309,Cơ thể & sức khỏe,涙,なみだ,namida,Nước mắt,涙が出る
310,Ăn uống,和食,わしょく,washoku,Ẩm thực Nhật,洋食 = món Âu
311,Ăn uống,おかず,おかず,okazu,Thức ăn kèm cơm,ご飯とおかず
312,Đếm & định lượng,～倍,～ばい,～bai,Gấp ... lần,2倍 = gấp đôi
313,Du lịch & địa điểm,シングル,シングル,shinguru,Phòng đơn; đơn,シングルルーム
314,Du lịch & địa điểm,ツイン,ツイン,tsuin,Phòng hai giường đơn,ツインルーム
315,Sinh hoạt & thao tác,洗濯物,せんたくもの,sentakumono,Đồ giặt; quần áo giặt,洗濯物を干す
316,Công nghệ & thông tin,DVD,ディーブイディー,dībuidī,Đĩa DVD,DVDを見る
317,Kính ngữ,どうなさいますか,どうなさいますか,dōnasaimasuka,Quý khách muốn thế nào ạ?,どうしますか kính ngữ
318,Mua sắm & dịch vụ,カット,カット,katto,Cắt tóc; kiểu cắt,カットしてください
319,Mua sắm & dịch vụ,ショート,ショート,shōto,Tóc ngắn; ngắn,ショートヘア
320,Kính ngữ,これでよろしいでしょうか,これでよろしいでしょうか,koredeyoroshiideshōka,Như vậy đã được chưa ạ?,いいですか trang trọng
321,Cảm xúc & tình trạng,信じます,しんじます,shinjimasu,Tin tưởng,信じる = tin
322,Mua sắm & dịch vụ,キャンセルします,キャンセルします,kyanserushimasu,Hủy đặt chỗ,予約をキャンセルする
323,Giao tiếp & xã hội,知らせます,しらせます,shirasemasu,Thông báo,知らせ = tin tức
324,Mua sắm & dịch vụ,保証書,ほしょうしょ,hoshōsho,Phiếu bảo hành,保証 = bảo đảm
325,Thể thao & hoạt động,キャンプ,キャンプ,kyanpu,Cắm trại,キャンプに行く
326,Giao tiếp & xã hội,中止,ちゅうし,chūshi,Hủy; đình chỉ sự kiện,試合を中止する
327,Thiên nhiên & môi trường,梅,うめ,ume,Cây/hoa mơ Nhật,梅の花
328,Giao thông & an toàn,110番,ひゃくとおばん,hyakutooban,Số gọi cảnh sát Nhật,"110 cảnh sát, 119 cứu hỏa"
329,Giao thông & an toàn,119番,ひゃくじゅうきゅうばん,hyakujūkyūban,Số cứu hỏa/cấp cứu Nhật,119 = cứu thương/cứu hỏa
330,Giao tiếp & ngữ pháp,急に,きゅうに,kyūni,Đột nhiên,急に雨が降る
331,Giao tiếp & ngữ pháp,無理に,むりに,murini,Một cách ép buộc; cố quá,無理にしない
332,Giao tiếp & ngữ pháp,楽しみにしています,たのしみにしています,tanoshiminishiteimasu,Đang mong chờ,旅行を楽しみにする
333,Giao tiếp & ngữ pháp,以上です,いじょうです,ijōdesu,Xin hết; đó là tất cả,Kết thúc báo cáo
334,Công việc & học tập,係員,かかりいん,kakariin,Nhân viên phụ trách,駅の係員
335,Thể thao & hoạt động,スタート,スタート,sutāto,Bắt đầu; điểm xuất phát,スタートする
336,Thể thao & hoạt động,優勝します,ゆうしょうします,yūshōshimasu,Giành chức vô địch,優勝者 = nhà vô địch
337,Giao thông & an toàn,帰ってきます,かえってきます,kaettekimasu,Quay trở về,帰る + 来る
338,Giao thông & an toàn,バスが出ます,バスがでます,basugademasu,Xe buýt xuất phát,バスが出る
339,Giao thông & an toàn,荷物が届きます,にもつがとどきます,nimotsugatodokimasu,Hành lý được giao đến,届く = đến nơi
340,Văn hóa & giáo dục,大学に入学します,だいがくににゅうがくします,daigakuninyūgakushimasu,Nhập học đại học,入学 ↔ 卒業
341,Văn hóa & giáo dục,大学を卒業します,だいがくをそつぎょうします,daigakuosotsugyōshimasu,Tốt nghiệp đại học,卒業 = tốt nghiệp
342,Ăn uống,焼きます,やきます,yakimasu,Nướng; đốt,焼く tha động từ
343,Ăn uống,パンが焼けます,パンがやけます,pangayakemasu,Bánh mì được nướng chín,焼ける tự động từ
344,Ăn uống,肉が焼けます,にくがやけます,nikugayakemasu,Thịt được nướng chín,焼ける tự động từ
345,Mua sắm & dịch vụ,宅配便,たくはいびん,takuhaibin,Dịch vụ giao hàng tận nhà,宅配 = giao tận nơi
346,Giao tiếp & ngữ pháp,原因,げんいん,gen'in,Nguyên nhân,原因を調べる
347,Giao tiếp & ngữ pháp,こちら,こちら,kochira,Phía này; bên này (lịch sự),こっち thân mật
348,Du lịch & địa điểm,遠い,とおい,tooi,Xa,近い đối nghĩa
349,Giao tiếp & ngữ pháp,～のところ,～のところ,～notokoro,Chỗ của...; tại...,田中さんのところ
350,Thời gian,半年,はんとし,hantoshi,Nửa năm,はんねん cũng đọc
351,Giao tiếp & ngữ pháp,ちょうど,ちょうど,chōdo,Vừa đúng; vừa khéo,ちょうど3時
352,Giao tiếp & ngữ pháp,今いいですか,いまいいですか,imaiidesuka,Bây giờ có tiện không?,Hỏi trước khi nói chuyện
353,Mua sắm & dịch vụ,サービスセンター,サービスセンター,sābisu sentā,Trung tâm dịch vụ,サービス = dịch vụ
354,Đồ dùng & gia đình,ガスレンジ,ガスレンジ,gasurenji,Bếp gas,ガスコンロ
355,Kính ngữ,申し訳ありません,もうしわけありません,mōshiwakearimasen,Thành thật xin lỗi,Trang trọng hơn すみません
356,Kính ngữ,どちら様でしょうか,どちらさまでしょうか,dochirasamadeshōka,Xin hỏi quý vị là ai ạ?,どなたですか trang trọng
357,Kính ngữ,お待たせしました,おまたせしました,omataseshimashita,Xin lỗi đã để quý khách đợi,待つ = chờ
358,Sinh hoạt & thao tác,向かいます,むかいます,mukaimasu,Hướng đến; đi về phía,駅に向かう
359,Thiên nhiên & môi trường,風が吹きます,かぜがふきます,kazegafukimasu,Gió thổi,吹く = thổi
360,Thiên nhiên & môi trường,ゴミが燃えます,ゴミがもえます,gomigamoemasu,Rác cháy,燃える = cháy
361,Giao tiếp & xã hội,集まります,あつまります,atsumarimasu,Tập hợp,集める = tập hợp cái gì
362,Giao tiếp & xã hội,別れます,わかれます,wakaremasu,Chia tay; tạm biệt,友達と別れる
363,Cơ thể & sức khỏe,音がします,おとがします,otogashimasu,Có tiếng động,音がする
364,Ăn uống,味がします,あじがします,ajigashimasu,Có vị,変な味がする
365,Cơ thể & sức khỏe,匂いがします,においがします,nioigashimasu,Có mùi,いい匂いがする
366,Màu sắc & miêu tả,ひどい,ひどい,hidoi,Tệ; kinh khủng,ひどい雨
367,Khoa học & xã hội,実験,じっけん,jikken,Thí nghiệm,実験をする
368,Khoa học & xã hội,データ,データ,dēta,Dữ liệu,データを集める
369,Khoa học & xã hội,化学,かがく,kagaku,Hóa học,科学（かがく）là khoa học
370,Văn hóa & giáo dục,文学,ぶんがく,bungaku,Văn học,日本文学
371,Giao thông & an toàn,パトカー,パトカー,patokā,Xe cảnh sát,パトロールカー
372,Khoa học & xã hội,酸性,さんせい,sansei,Tính axit,アルカリ性 đối nghĩa
373,Khoa học & xã hội,大統領,だいとうりょう,daitōryō,Tổng thống,首相 = thủ tướng
374,Giao tiếp & ngữ pháp,～によると,～によると,～niyoruto,Theo (nguồn tin),ニュースによると
375,Giao tiếp & xã hội,婚約します,こんやくします,kon'yakushimasu,Đính hôn,結婚 = kết hôn
376,Giao tiếp & xã hội,恋人,こいびと,koibito,Người yêu,恋 = tình yêu
377,Giao tiếp & xã hội,相手,あいて,aite,Đối phương; đối tác,話し相手
378,Giao tiếp & xã hội,知り合います,しりあいます,shiriaimasu,"Làm quen, quen biết",知り合い = người quen
379,Sinh hoạt & thao tác,降ろします,おろします,oroshimasu,Hạ xuống; cho xuống xe,降りる = tự xuống
380,Giao tiếp & xã hội,届けます,とどけます,todokemasu,"Giao, chuyển đến",届く = được giao đến
381,Giao tiếp & xã hội,世話をします,せわをします,sewaoshimasu,Chăm sóc; giúp đỡ,お世話になります
382,Công nghệ & thông tin,録音します,ろくおんします,rokuonshimasu,Ghi âm,録 = ghi lại
383,Công nghệ & thông tin,ファイル,ファイル,fairu,Tệp; hồ sơ,ファイルを保存する
384,Giao tiếp & ngữ pháp,自由に,じゆうに,jiyūni,Tự do; tùy ý,自由に使う
385,Giao tiếp & ngữ pháp,いいことですね,いいことですね,iikotodesune,Đó là chuyện tốt nhỉ,いいこと = điều tốt
386,Kính ngữ,お忙しいですか,おいそがしいですか,oisogashiidesuka,Quý vị có bận không?,忙しい kính trọng
387,Cảm xúc & tình trạng,楽しみます,たのしみます,tanoshimimasu,Tận hưởng,旅行を楽しむ
388,Mua sắm & dịch vụ,営業,えいぎょう,eigyō,Kinh doanh; hoạt động,営業時間
389,Thời gian,それまでに,それまでに,soremadeni,Trước thời điểm đó,までに = hạn chót
390,Giao tiếp & ngữ pháp,構いません,かまいません,kamaimasen,Không sao; không phiền,～ても構いません
391,Sinh hoạt & thao tác,利用します,りようします,riyōshimasu,Sử dụng dịch vụ,施設を利用する
392,Công việc & học tập,会社に勤めます,かいしゃにつとめます,kaishanitsutomemasu,Làm việc tại công ty,勤める = làm ở
393,Giao tiếp & xã hội,一緒に,いっしょに,isshoni,Cùng nhau,一緒に行く
394,Thời gian,過ごします,すごします,sugoshimasu,Trải qua (thời gian),楽しく過ごす
395,Kính ngữ,召し上がります,めしあがります,meshiagarimasu,Ăn; uống (kính ngữ),食べる・飲む kính ngữ
396,Kính ngữ,おっしゃいます,おっしゃいます,osshaimasu,Nói (kính ngữ),言う kính ngữ
397,Kính ngữ,なさいます,なさいます,nasaimasu,Làm (kính ngữ),する kính ngữ
398,Kính ngữ,ご覧になります,ごらんになります,goranninarimasu,Xem (kính ngữ),見る kính ngữ
399,Kính ngữ,ご存じです,ごぞんじです,gozonjidesu,Biết (kính ngữ),知っている kính ngữ
400,Giao tiếp & xã hội,挨拶をします,あいさつをします,aisatsuoshimasu,Chào hỏi,挨拶 = lời chào
401,Du lịch & địa điểm,バス停,バスてい,basutei,Trạm xe buýt,停 = dừng
402,Gia đình & con người,奥様,おくさま,okusama,Phu nhân; vợ (rất lịch sự),奥さん thông thường hơn
403,Gia đình & con người,奥さん,おくさん,okusan,Vợ (người khác),妻 = vợ mình
404,Kính ngữ,～様,～さま,～sama,Ngài; quý vị (hậu tố kính trọng),田中様
405,Giao tiếp & ngữ pháp,どなたでも,どなたでも,donatademo,Bất kỳ ai (lịch sự),誰でも
406,Giao tiếp & ngữ pháp,誰でも,だれでも,daredemo,Bất kỳ ai,だれ = ai
407,Thời gian,たまに,たまに,tamani,Thỉnh thoảng,ときどき = đôi khi
408,Sức khỏe & y tế,熱を出します,ねつをだします,netsuodashimasu,Bị sốt,熱 = sốt/nhiệt
409,Kính ngữ,よろしくお伝えください,よろしくおつたえください,yoroshikuotsutaekudasai,Xin chuyển lời hỏi thăm,お伝え = chuyển lời
410,Kính ngữ,いたします,いたします,itashimasu,Làm (khiêm nhường),する → いたす
411,Kính ngữ,拝見します,はいけんします,haikenshimasu,Xem (khiêm nhường),見る → 拝見する
412,Kính ngữ,存じます,ぞんじます,zonjimasu,Biết; nghĩ (khiêm nhường),知る・思う
413,Kính ngữ,伺います,うかがいます,ukagaimasu,Hỏi; thăm; đến (khiêm nhường),聞く・行く・訪ねる
414,Kính ngữ,お目にかかります,おめにかかります,omenikakarimasu,Gặp (khiêm nhường),会う → お目にかかる
415,Sinh hoạt & thao tác,用意します,よういします,yōishimasu,Chuẩn bị,準備する gần nghĩa
416,Du lịch & địa điểm,ガイド,ガイド,gaido,Hướng dẫn viên; hướng dẫn,旅行ガイド
417,Công nghệ & thông tin,メールアドレス,メールアドレス,mēru adoresu,Địa chỉ email,メール = thư điện tử
418,Công việc & học tập,スケジュール,スケジュール,sukejūru,Lịch trình,"予定 = lịch, dự định"
419,Thời gian,再来月,さらいげつ,saraigetsu,Tháng sau nữa,来月 = tháng sau
420,Thời gian,～頃,～ごろ,～goro,Khoảng (thời điểm),3時ごろ
421,Cảm xúc & tình trạng,緊張します,きんちょうします,kinchōshimasu,"Căng thẳng, hồi hộp",試験で緊張する
422,Thể thao & hoạt động,賞金,しょうきん,shōkin,Tiền thưởng cuộc thi,賞 = giải thưởng
423,Cảm xúc & tình trạng,夢が叶います,ゆめがかないます,yumegakanaimasu,Ước mơ thành hiện thực,叶う = thành hiện thực
424,Giao tiếp & xã hội,応援します,おうえんします,ōenshimasu,"Cổ vũ, ủng hộ",チームを応援する
425,Giao tiếp & ngữ pháp,心から,こころから,kokorokara,Từ tận đáy lòng,心から感謝する
426,Giao tiếp & xã hội,感謝します,かんしゃします,kanshashimasu,Biết ơn; cảm tạ,感謝 = lòng biết ơn
427,Động từ & giao tiếp,見る,みる,miru,"Xem, nhìn",テレビを見る = xem TV
428,Động từ & giao tiếp,探す,さがす,sagasu,Tìm kiếm,物を探す = tìm đồ
429,Thời gian & lịch trình,時間に遅れる,じかんにおくれる,jikanniokureru,Đến muộn giờ,遅れる ↔ 間に合う
430,Thời gian & lịch trình,時間に間に合う,じかんにまにあう,jikannimaniau,Kịp giờ,～に間に合う = kịp thời hạn
431,Động từ & giao tiếp,やる,やる,yaru,"Làm, cho (thân mật)",する gần nghĩa với やる
432,Động từ & giao tiếp,拾う,ひろう,hirō,Nhặt,財布を拾う = nhặt ví
433,Động từ & giao tiếp,連絡する,れんらくする,renrakusuru,Liên lạc,友達に連絡する
434,Cảm xúc & sức khỏe,気分がいい,きぶんがいい,kibungaii,"Cảm thấy khỏe, dễ chịu",気分 ↔ 気持ち trong nhiều ngữ cảnh
435,Cảm xúc & sức khỏe,気分が悪い,きぶんがわるい,kibungawarui,"Khó chịu, thấy không khỏe",気分が悪くなる = thấy khó chịu
436,Động từ & giao tiếp,食べたい,たべたい,tabetai,Muốn ăn,Vます bỏ ます + たい
437,Sự kiện & hoạt động,運動会,うんどうかい,undōkai,Ngày hội thể thao,運動 + 会
438,Sự kiện & hoạt động,盆踊り,ぼんおどり,bon'odori,Điệu múa lễ Obon,盆 = Obon; 踊り = điệu múa
439,Sự kiện & hoạt động,フリーマーケット,ふりーまーけっと,furīmāketto,"Chợ đồ cũ, chợ trời",Từ tiếng Anh flea market
440,Địa điểm & địa lý,場所,ばしょ,basho,Địa điểm,場所を教える
441,Sự kiện & hoạt động,ボランティア,ぼらんてぃあ,borantia,Tình nguyện viên; tình nguyện,ボランティア活動
442,Đồ dùng & sinh hoạt,財布,さいふ,saifu,Ví tiền,財布を落とす = đánh rơi ví
443,Đồ dùng & sinh hoạt,ごみ,ごみ,gomi,Rác,ごみを出す
444,Địa điểm & địa lý,国会議事堂,こっかいぎじどう,kokkaigijidō,Tòa nhà Quốc hội,国会 = Quốc hội
445,Thời gian & lịch trình,平日,へいじつ,heijitsu,"Ngày trong tuần, ngày làm việc",平日 ↔ 週末
446,Thời gian & lịch trình,今度,こんど,kondo,Lần này; lần tới,Lấy nghĩa theo ngữ cảnh
447,Trạng từ & liên kết,ずいぶん,ずいぶん,zuibun,Khá nhiều; đáng kể,ずいぶん寒い = lạnh ghê
448,Trạng từ & liên kết,直接,ちょくせつ,chokusetsu,Trực tiếp,直接会う = gặp trực tiếp
449,Trạng từ & liên kết,いつでも,いつでも,itsudemo,Bất cứ lúc nào,いつ + でも
450,Trạng từ & liên kết,どこでも,どこでも,dokodemo,Bất kỳ đâu,どこ + でも
451,Trạng từ & liên kết,何でも,なんでも,nandemo,Bất cứ thứ gì,何 + でも
452,Động từ & giao tiếp,道を走る,みちをはしる,michiohashiru,Chạy trên đường,走る = chạy
453,Động từ & giao tiếp,教室を開く,きょうしつをひらく,kyōshitsuohiraku,Mở lớp học,開く có thể đọc ひらく
454,Động vật & thiên nhiên,ペット,ぺっと,petto,Thú cưng,ペットを飼う
455,Sự kiện & hoạt động,花火,はなび,hanabi,Pháo hoa,花 + 火
456,Đồ dùng & sinh hoạt,道具,どうぐ,dōgu,Dụng cụ,道具を使う
457,Mua sắm & dịch vụ,クリーニング,くりーにんぐ,kurīningu,"Giặt khô, dịch vụ giặt là",クリーニングに出す
458,Nhà cửa & đồ dùng,キッチン,きっちん,kitchin,Bếp,台所 gần nghĩa
459,Nhà cửa & đồ dùng,パーティールーム,ぱーてぃーるーむ,pātīrūmu,Phòng tiệc,パーティー + ルーム
460,Cơ thể & sức khỏe,肩,かた,kata,Vai,肩が痛い = đau vai
461,Trạng từ & liên kết,ほかの,ほかの,hokano,"Khác, ngoài ra",ほかの人 = người khác
462,Trạng từ & liên kết,はっきり,はっきり,hakkiri,Rõ ràng,はっきり言う
463,Thời gian & lịch trình,いつか,いつか,itsuka,Một ngày nào đó,いつか日本に行く
464,Nhà cửa & đồ dùng,家具,かぐ,kagu,Đồ nội thất,家具を買う
465,Giao tiếp & ngữ pháp,どういう意味,どういういみ,dōiuimi,Nghĩa là gì,これはどういう意味ですか
466,Nhà cửa & đồ dùng,本棚,ほんだな,hondana,Giá sách,本 + 棚
467,Động từ & giao tiếp,建てる,たてる,tateru,Xây dựng,家を建てる
468,Cảm xúc & tính cách,素晴らしい,すばらしい,subarashii,Tuyệt vời,素晴らしい景色
469,Mua sắm & dịch vụ,パンが売れる,ぱんがうれる,pangaureru,Bánh mì bán chạy/được bán,売る ↔ 売れる
470,Động từ & giao tiếp,踊る,おどる,odoru,Nhảy múa,踊り = điệu múa
471,Động từ & giao tiếp,噛む,かむ,kamu,"Nhai, cắn",よく噛む = nhai kỹ
472,Động từ & giao tiếp,選ぶ,えらぶ,erabu,Lựa chọn,二つから選ぶ
473,Giáo dục & học tập,大学に通う,だいがくにかよう,daigakunikayō,"Theo học đại học, đi học đại học đều đặn",通う = đi lại thường xuyên
474,Động từ & giao tiếp,メモする,めもする,memosuru,Ghi chú,メモを取る
475,Cảm xúc & tính cách,真面目,まじめ,majime,"Chăm chỉ, nghiêm túc",真面目な人
476,Cảm xúc & tính cách,熱心,ねっしん,nesshin,"Nhiệt tình, tận tâm",熱心に勉強する
477,Cảm xúc & tính cách,偉い,えらい,erai,"Giỏi, đáng khen; có địa vị cao",偉い人
478,Trạng từ & liên kết,ちょうどいい,ちょうどいい,chōdoii,"Vừa vặn, vừa đủ",サイズがちょうどいい
479,Địa điểm & địa lý,景色,けしき,keshiki,Phong cảnh,景色がきれい
480,Mua sắm & dịch vụ,美容院,びよういん,biyōin,Tiệm làm tóc,病院（びょういん）là bệnh viện
481,Nhà cửa & đồ dùng,台所,だいどころ,daidokoro,Nhà bếp,キッチン gần nghĩa
482,Cảm xúc & tính cách,経験がある,けいけんがある,keikengaaru,Có kinh nghiệm,経験する
483,Cơ thể & sức khỏe,力,ちから,chikara,Sức mạnh,力がある
484,Cảm xúc & tính cách,人気がある,にんきがある,ninkigaaru,"Được yêu thích, nổi tiếng",人気のある歌手
485,Màu sắc & cảm giác,色,いろ,iro,Màu sắc,色が変わる
486,Màu sắc & cảm giác,味,あじ,aji,Hương vị,味がする
487,Ăn uống,ガム,がむ,gamu,Kẹo cao su,ガムを噛む
488,Mua sắm & dịch vụ,品物,しなもの,shinamono,"Hàng hóa, món đồ",品物を選ぶ
489,Mua sắm & dịch vụ,値段,ねだん,nedan,Giá tiền,値段が高い
490,Công việc & nghề nghiệp,給料,きゅうりょう,kyūryō,Lương,給料をもらう
491,Công việc & nghề nghiệp,ボーナス,ぼーなす,bōnasu,Tiền thưởng,ボーナスが出る
492,Giải trí & văn hóa,ゲーム,げーむ,gēmu,Trò chơi,ゲームをする
493,Giải trí & văn hóa,番組,ばんぐみ,bangumi,Chương trình (TV),テレビ番組
494,Giải trí & văn hóa,ドラマ,どらま,dorama,Phim truyền hình,ドラマを見る
495,Giải trí & văn hóa,歌手,かしゅ,kashu,Ca sĩ,歌を歌う
496,Giải trí & văn hóa,歌詞,かし,kashi,Lời bài hát,歌 + 詞
497,Giải trí & văn hóa,小説,しょうせつ,shōsetsu,Tiểu thuyết,小説を読む
498,Nghề nghiệp & chuyên môn,～家,～か,～ka,Nhà chuyên môn; người làm nghề,作家・画家・音楽家
499,Nghề nghiệp & chuyên môn,建築家,けんちくか,kenchikuka,Kiến trúc sư,建築 + 家
500,Nghề nghiệp & chuyên môn,音楽家,おんがくか,ongakuka,"Nhạc sĩ, nhà hoạt động âm nhạc",音楽 + 家
501,Nhà cửa & đồ dùng,洗濯機,せんたくき,sentakuki,Máy giặt,洗濯 + 機
502,Nhà cửa & đồ dùng,掃除機,そうじき,sōjiki,Máy hút bụi,掃除 + 機
503,Nhà cửa & đồ dùng,コピー機,こぴーき,kopīki,Máy photocopy,コピー + 機
504,Gia đình & con người,息子さん,むすこさん,musukosan,Con trai (của người khác),息子 của mình
505,Gia đình & con người,娘さん,むすめさん,musumesan,Con gái (của người khác),娘 của mình
506,Thời gian & lịch trình,将来,しょうらい,shōrai,Tương lai,将来の夢
507,Giao tiếp & ngữ pháp,ちょっとお願いがあるんですが,ちょっとおねがいがあるんですが,chottoonegaigaarundesuga,Tôi có một việc muốn nhờ...,Mở đầu lời nhờ vả lịch sự
508,Giao tiếp & ngữ pháp,会話,かいわ,kaiwa,Hội thoại,会話の練習
509,Thời gian & lịch trình,しばらく,しばらく,shibaraku,"Một lúc, một thời gian",しばらく待つ
510,Trạng từ & liên kết,大抵,たいてい,taitei,"Thường, phần lớn",大抵家にいる
511,Nhà cửa & đồ dùng,ドアが開く,どあがあく,doagaaku,Cửa mở,開ける（あける）= mở cửa (chủ động)
512,Nhà cửa & đồ dùng,ドアが閉まる,どあがしまる,doagashimaru,Cửa đóng,閉める（しめる）= đóng cửa
513,Nhà cửa & đồ dùng,電気がつく,でんきがつく,denkigatsuku,"Đèn bật, sáng lên",電気をつける = bật đèn
514,Nhà cửa & đồ dùng,電気が消える,でんきがきえる,denkigakieru,Đèn tắt,電気を消す = tắt đèn
515,Đồ dùng & sinh hoạt,携帯,けいたい,keitai,Điện thoại di động (cách nói rút gọn),携帯電話
516,Đồ dùng & sinh hoạt,壊れる,こわれる,kowareru,"Hỏng, vỡ",壊す = làm hỏng
517,Đồ dùng & sinh hoạt,茶碗が割れる,ちゃわんがわれる,chawangawareru,Bát bị vỡ,割る = làm vỡ
518,Cảm xúc & tính cách,気が折れる,きがおれる,kigaoreru,"Nản chí, nhụt ý chí",Khác 心が折れる (phổ biến hơn)
519,Đồ dùng & sinh hoạt,服が汚れる,ふくがよごれる,fukugayogoreru,Quần áo bị bẩn,汚す = làm bẩn
520,Đồ dùng & sinh hoạt,ポケット,ぽけっと,poketto,Túi áo/quần,ポケットに入れる
521,Đồ dùng & sinh hoạt,ボタンが外れる,ぼたんがはずれる,botangahazureru,Cúc áo bị tuột,外す = tháo ra
522,Giao thông & phương tiện,車が止まる,くるまがとまる,kurumagatomaru,Xe dừng,止める = dừng xe
523,Động từ & giao tiếp,間違える,まちがえる,machigaeru,"Nhầm, mắc lỗi",間違い = lỗi
524,Động từ & giao tiếp,落とす,おとす,otosu,"Đánh rơi, làm rơi",落ちる = rơi xuống
525,Nhà cửa & đồ dùng,鍵がかかる,かぎがかかる,kagigakakaru,Khóa đã khóa/được khóa,鍵をかける = khóa
526,Động từ & giao tiếp,拭く,ふく,fuku,"Lau, chùi",テーブルを拭く
527,Động từ & giao tiếp,取り替える,とりかえる,torikaeru,"Thay thế, đổi",電池を取り替える
528,Động từ & giao tiếp,片付ける,かたづける,katazukeru,Dọn dẹp,部屋を片付ける
529,Nhà cửa & đồ dùng,お皿,おさら,osara,Đĩa,皿を洗う
530,Nhà cửa & đồ dùng,お茶碗,おちゃわん,ochawan,Bát cơm,茶碗が割れる
531,Nhà cửa & đồ dùng,コップ,こっぷ,koppu,"Cốc, ly",コップに水を入れる
532,Nhà cửa & đồ dùng,袋,ふくろ,fukuro,"Túi, bao",袋に入れる
533,Công việc & nghề nghiệp,書類,しょるい,shorui,"Giấy tờ, tài liệu",書類を出す
534,Động vật & thiên nhiên,枝,えだ,eda,Cành cây,木の枝
535,Giao thông & phương tiện,駅員,えきいん,ekiin,Nhân viên nhà ga,駅 + 員
536,Giao tiếp & ngữ pháp,返事をする,へんじをする,henjiosuru,"Trả lời, hồi âm",返事を待つ
537,Giao tiếp & ngữ pháp,お先にどうぞ,おさきにどうぞ,osakinidōzo,Xin mời đi trước,Dùng khi nhường lượt
538,Đồ dùng & sinh hoạt,忘れ物,わすれもの,wasuremono,Đồ bỏ quên,忘れ物をする
539,Địa điểm & địa lý,左側,ひだりがわ,hidarigawa,Bên trái,左 ↔ 右
540,Địa điểm & địa lý,右側,みぎがわ,migigawa,Bên phải,右 ↔ 左
541,Giao tiếp & ngữ pháp,覚えていません,おぼえていません,oboeteimasen,Tôi không nhớ,覚える = nhớ
542,Giao thông & phương tiện,網棚,あみだな,amidana,Giá để hành lý (trên tàu),網 + 棚
543,Động từ & giao tiếp,掛ける,かける,kakeru,Treo; gọi điện; đeo (tùy ngữ cảnh),電話をかける
544,Động từ & giao tiếp,飾る,かざる,kazaru,Trang trí,花を飾る
545,Động từ & giao tiếp,並べる,ならべる,naraberu,Xếp thành hàng,並ぶ = xếp hàng
546,Động từ & giao tiếp,植える,うえる,ueru,Trồng cây,木を植える
547,Động từ & giao tiếp,戻す,もどす,modosu,Đưa về chỗ cũ,戻る = trở lại
548,Động từ & giao tiếp,まとめる,まとめる,matomeru,"Gom, tổng hợp",書類をまとめる
549,Động từ & giao tiếp,しまう,しまう,shimau,Cất đi; hoàn tất,しまってください = hãy cất đi
550,Động từ & giao tiếp,決める,きめる,kimeru,Quyết định,決まる = được quyết định
551,Giáo dục & học tập,予習する,よしゅうする,yoshūsuru,Học bài trước,予習 ↔ 復習
552,Giáo dục & học tập,復習する,ふくしゅうする,fukushūsuru,Ôn tập,復習 ↔ 予習
553,Động từ & giao tiếp,そのままにする,そのままにする,sonomamanisuru,Để nguyên như vậy,そのまま = nguyên trạng
554,Giáo dục & học tập,授業,じゅぎょう,jugyō,"Tiết học, buổi học",授業に出る
555,Giáo dục & học tập,講義,こうぎ,kōgi,Bài giảng,講義を聞く
556,Công việc & nghề nghiệp,ミーティング,みーてぃんぐ,mītingu,Cuộc họp,会議 gần nghĩa
557,Thời gian & lịch trình,予定,よてい,yotei,"Kế hoạch, dự định",予定があります
558,Giao tiếp & ngữ pháp,お知らせ,おしらせ,oshirase,Thông báo,お知らせがあります
559,Du lịch & địa điểm,ガイドブック,がいどぶっく,gaidobukku,Sách hướng dẫn du lịch,ガイド + ブック
560,Thời gian & lịch trình,カレンダー,かれんだー,karendā,Lịch,カレンダーを掛ける
561,Đồ dùng & sinh hoạt,ポスター,ぽすたー,posutā,Áp phích,ポスターを貼る
562,Thời gian & lịch trình,予定表,よていひょう,yoteihyō,Bảng lịch trình,予定 + 表
563,Nhà cửa & đồ dùng,ゴミ箱,ごみばこ,gomibako,Thùng rác,ゴミ + 箱
564,Đồ dùng & sinh hoạt,人形,にんぎょう,ningyō,Búp bê,人 + 形
565,Nhà cửa & đồ dùng,花瓶,かびん,kabin,Bình hoa,花瓶に花を入れる
566,Nhà cửa & đồ dùng,鏡,かがみ,kagami,Gương,鏡を見る
567,Nhà cửa & đồ dùng,引き出し,ひきだし,hikidashi,Ngăn kéo,引き出しを開ける
568,Nhà cửa & đồ dùng,玄関,げんかん,genkan,"Lối vào nhà, tiền sảnh",玄関で靴を脱ぐ
569,Nhà cửa & đồ dùng,壁,かべ,kabe,Tường,壁に掛ける
570,Địa điểm & địa lý,池,いけ,ike,Ao,池に魚がいる
571,Địa điểm & địa lý,元のところ,もとのところ,motonotokoro,Chỗ ban đầu,元のところに戻す
572,Trạng từ & liên kết,まだ,まだ,mada,"Vẫn, còn; vẫn chưa",まだ～ない = chưa
573,Địa điểm & địa lý,周り,まわり,mawari,Xung quanh,家の周り
574,Địa điểm & địa lý,真ん中,まんなか,mannaka,Chính giữa,部屋の真ん中
575,Đồ dùng & sinh hoạt,リュック,りゅっく,ryukku,Ba lô,リュックを背負う
576,Đồ dùng & sinh hoạt,非常袋,ひじょうぶくろ,hijōbukuro,Túi đồ khẩn cấp,非常 = khẩn cấp
577,Đồ dùng & sinh hoạt,懐中電灯,かいちゅうでんとう,kaichūdentō,Đèn pin,電灯 = đèn
578,Động từ & giao tiếp,生活する,せいかつする,seikatsusuru,"Sinh sống, sinh hoạt",生活費 = sinh hoạt phí
579,Động từ & giao tiếp,続ける,つづける,tsuzukeru,Tiếp tục,勉強を続ける
580,Động từ & giao tiếp,見つける,みつける,mitsukeru,Tìm thấy,見つかる = được tìm thấy
581,Công việc & nghề nghiệp,休みを取る,やすみをとる,yasumiotoru,Xin nghỉ phép,休みを取ります
582,Giáo dục & học tập,試験を受ける,しけんをうける,shikenōkeru,Dự thi,受ける = tham dự/nhận
583,Động từ & giao tiếp,申し込む,もうしこむ,mōshikomu,Đăng ký,イベントに申し込む
584,Công việc & nghề nghiệp,休憩する,きゅうけいする,kyūkeisuru,Nghỉ giải lao,休憩時間
585,Thời gian & lịch trình,連休,れんきゅう,renkyū,Kỳ nghỉ nhiều ngày liên tiếp,連 + 休
586,Giáo dục & học tập,作文,さくぶん,sakubun,Bài văn,作文を書く
587,Giáo dục & học tập,発表,はっぴょう,happyō,"Bài phát biểu, công bố",発表する
588,Giải trí & văn hóa,展覧会,てんらんかい,tenrankai,Triển lãm,絵の展覧会
589,Sự kiện & hoạt động,結婚式,けっこんしき,kekkonshiki,Lễ cưới,結婚 + 式
590,Sự kiện & hoạt động,成人式,せいじんしき,seijinshiki,Lễ trưởng thành,成人 = trưởng thành
591,Giáo dục & học tập,入学式,にゅうがくしき,nyūgakushiki,Lễ nhập học,入学 + 式
592,Công việc & nghề nghiệp,本社,ほんしゃ,honsha,Trụ sở chính,本社 ↔ 支店
593,Công việc & nghề nghiệp,支店,してん,shiten,Chi nhánh,本社 ↔ 支店
594,Địa điểm & địa lý,教会,きょうかい,kyōkai,Nhà thờ,教会に行く
595,Giáo dục & học tập,大学院,だいがくいん,daigakuin,Trường sau đại học,大学 + 院
596,Địa điểm & địa lý,動物園,どうぶつえん,dōbutsuen,Sở thú,動物 + 園
597,Du lịch & địa điểm,温泉,おんせん,onsen,Suối nước nóng,温泉に入る
598,Thời gian & lịch trình,帰り,かえり,kaeri,Đường về; lúc về,帰りに寄る
599,Gia đình & con người,お子さん,おこさん,okosan,Con của người khác (lịch sự),子ども của mình
600,Động từ & giao tiếp,残る,のこる,nokoru,Còn lại,時間が残る
601,Giáo dục & học tập,入学試験,にゅうがくしけん,nyūgakushiken,Kỳ thi đầu vào,入学 + 試験
602,Trạng từ & liên kết,ずっと,ずっと,zutto,"Suốt, mãi; hơn nhiều",ずっと待つ
603,Động từ & giao tiếp,運動する,うんどうする,undōsuru,"Tập thể dục, vận động",運動会
604,Động từ & giao tiếp,成功する,せいこうする,seikōsuru,Thành công,成功 ↔ 失敗
605,Giáo dục & học tập,試験に失敗する,しけんにしっぱいする,shikennishippaisuru,Thi thất bại,失敗 ↔ 成功
606,Giáo dục & học tập,試験に合格する,しけんにごうかくする,shikennigōkakusuru,Thi đỗ,合格 ↔ 不合格
607,Thời tiết & thiên nhiên,雨がやむ,あめがやむ,amegayamu,Mưa tạnh,雨が降る ↔ やむ
608,Thời tiết & thiên nhiên,晴れる,はれる,hareru,"Trời quang, nắng",晴れ
609,Thời tiết & thiên nhiên,曇る,くもる,kumoru,Trời nhiều mây,曇り
610,Cơ thể & sức khỏe,熱が続く,ねつがつづく,netsugatsuzuku,Sốt kéo dài,熱がある
611,Cơ thể & sức khỏe,風邪をひく,かぜをひく,kazeohiku,Bị cảm,風邪が治る
612,Động từ & giao tiếp,冷やす,ひやす,hiyasu,Làm lạnh,冷える = lạnh đi
613,Giao thông & phương tiện,道が混む,みちがこむ,michigakomu,"Đường đông, kẹt",混む ↔ すく
614,Giao thông & phương tiện,道がすく,みちがすく,michigasuku,"Đường vắng, thông thoáng",すく ↔ 混む
615,Sự kiện & hoạt động,試合に出る,しあいにでる,shiainideru,Tham gia trận đấu,試合 = trận đấu
616,Sự kiện & hoạt động,パーティーに出る,ぱーてぃーにでる,pātīnideru,Tham dự tiệc,出席する gần nghĩa
617,Cảm xúc & tính cách,無理をする,むりをする,muriosuru,Gắng sức quá mức,無理しないで
618,Cảm xúc & tính cách,おかしい,おかしい,okashii,"Lạ, kỳ quặc; buồn cười",おかしい音
619,Cảm xúc & tính cách,うるさい,うるさい,urusai,"Ồn ào, phiền",静か ↔ うるさい
620,Giáo dục & học tập,先生,せんせい,sensei,Giáo viên,先生に聞く
621,Cơ thể & sức khỏe,火傷をする,やけどをする,yakedoosuru,Bị bỏng,火傷 = bỏng
622,Cơ thể & sức khỏe,怪我をする,けがをする,kegaosuru,Bị thương,けが
623,Cơ thể & sức khỏe,咳をする,せきをする,sekiosuru,Ho,咳が出る
624,Cơ thể & sức khỏe,インフルエンザ,いんふるえんざ,infuruenza,Cúm influenza,インフルエンザにかかる
625,Thời tiết & thiên nhiên,太陽,たいよう,taiyō,Mặt trời,太陽が昇る
626,Thời tiết & thiên nhiên,星,ほし,hoshi,Ngôi sao,星が見える
627,Cơ thể & sức khỏe,風邪,かぜ,kaze,Cảm lạnh,風邪をひく
628,Địa điểm & địa lý,南西,なんせい,nansei,Tây nam,南 + 西
629,Đồ dùng & sinh hoạt,水道,すいどう,suidō,"Nước máy, hệ thống cấp nước",水道代
630,Giao thông & phương tiện,エンジン,えんじん,enjin,Động cơ,エンジンをかける
631,Sự kiện & hoạt động,チーム,ちーむ,chīmu,"Đội, nhóm",チームに入る
632,Thời gian & lịch trình,今夜,こんや,kon'ya,Tối nay,今夜会う
633,Thời gian & lịch trình,夕方,ゆうがた,yūgata,Chiều tối,夕方五時
634,Địa điểm & địa lý,前,まえ,mae,Trước,前 ↔ 後ろ
635,Thời gian & lịch trình,遅く,おそく,osoku,Muộn; chậm,遅くなる
636,Trạng từ & liên kết,こんなに,こんなに,konnani,Đến mức này,こんなに大きい
637,Trạng từ & liên kết,そんなに,そんなに,sonnani,Đến mức đó,そんなに難しくない
638,Trạng từ & liên kết,あんなに,あんなに,annani,Đến mức kia,あんなに遠い
639,Cảm xúc & sức khỏe,元気,げんき,genki,"Khỏe, có sức sống",元気ですか
640,Trạng từ & liên kết,やや,やや,yaya,"Hơi, tương đối",やや高い
641,Cảm xúc & sức khỏe,ストレス,すとれす,sutoresu,Căng thẳng,ストレスがたまる
642,Thời gian & lịch trình,元旦,がんたん,gantan,Ngày đầu năm mới (sáng mùng 1),元日 = ngày đầu năm
643,Giao tiếp & ngữ pháp,それはいけませんね,それはいけませんね,sorehaikemasenne,Như vậy thì không ổn/đáng lo nhỉ,Phản ứng khi nghe chuyện không hay
644,Động từ & giao tiếp,逃げる,にげる,nigeru,Chạy trốn,逃げてください
645,Động từ & giao tiếp,騒ぐ,さわぐ,sawagu,"Làm ồn, náo loạn",騒がないで
646,Động từ & giao tiếp,諦める,あきらめる,akirameru,Từ bỏ,諦めないで
647,Động từ & giao tiếp,投げる,なげる,nageru,Ném,ボールを投げる
648,Động từ & giao tiếp,守る,まもる,mamoru,Bảo vệ; tuân thủ,規則を守る
649,Sự kiện & hoạt động,式が始まる,しきがはじまる,shikigahajimaru,Buổi lễ bắt đầu,始まる ↔ 始める
650,Công việc & nghề nghiệp,会議に出席する,かいぎにしゅっせきする,kaiginishussekisuru,Tham dự họp,出席 ↔ 欠席
651,Động từ & giao tiếp,伝える,つたえる,tsutaeru,"Truyền đạt, báo lại",よろしく伝える
652,Giao thông & phương tiện,車に注意する,くるまにちゅういする,kurumanichūisuru,Cẩn thận xe cộ,注意してください
653,Công việc & nghề nghiệp,席を外す,せきをはずす,sekiohazusu,Rời chỗ trong chốc lát,席を外しています
654,Động từ & giao tiếp,戻る,もどる,modoru,Quay lại,戻す = đưa trở lại
655,Giao tiếp & ngữ pháp,電話がある,でんわがある,denwagaaru,Có cuộc điện thoại,電話があります
656,Xã hội & môi trường,リサイクルする,りさいくるする,risaikurusuru,Tái chế,ごみをリサイクルする
657,Kanji N4 trọng tâm (Danh từ),経験,けいけん,keiken,Kinh nghiệm,Hán Việt: Kinh nghiệm
658,Kanji N4 trọng tâm (Danh từ),理由,りゆう,riyū,Lý do,Hán Việt: Lý do
659,Kanji N4 trọng tâm (Danh từ),約束,やくそく,yakusoku,"Lời hứa, cuộc hẹn",Hán Việt: Ước thúc
660,Kanji N4 trọng tâm (Danh từ),用事,ようじ,yōji,Việc cần làm,Hán Việt: Dụng sự
661,Kanji N4 trọng tâm (Danh từ),都合,つごう,tsugō,Sự thuận tiện,Hán Việt: Đô hợp
662,Kanji N4 trọng tâm (Danh từ),場合,ばあい,baai,Trường hợp,Hán Việt: Trường hợp
663,Kanji N4 trọng tâm (Danh từ),住所,じゅうしょ,jūsho,Địa chỉ,Hán Việt: Trú sở
664,Kanji N4 trọng tâm (Danh từ),連絡,れんらく,renraku,Liên lạc,Hán Việt: Liên lạc
665,Kanji N4 trọng tâm (Danh từ),準備,じゅんび,junbi,Chuẩn bị,Hán Việt: Chuẩn bị
666,Kanji N4 trọng tâm (Danh từ),説明,せつめい,setsumei,Giải thích,Hán Việt: Thuyết minh
667,Kanji N4 trọng tâm (Danh từ),質問,しつもん,shitsumon,Câu hỏi,Hán Việt: Chất vấn
668,Kanji N4 trọng tâm (Danh từ),意見,いけん,iken,Ý kiến,Hán Việt: Ý kiến
669,Kanji N4 trọng tâm (Danh từ),研究,けんきゅう,kenkyū,Nghiên cứu,Hán Việt: Nghiên cứu
670,Kanji N4 trọng tâm (Danh từ),試験,しけん,shiken,Kỳ thi,Hán Việt: Thí nghiệm
671,Kanji N4 trọng tâm (Danh từ),交通,こうつう,kōtsū,Giao thông,Hán Việt: Giao thông
672,Kanji N4 trọng tâm (Danh từ),事故,じこ,jiko,Tai nạn,Hán Việt: Sự cố
673,Kanji N4 trọng tâm (Danh từ),料金,りょうきん,ryōkin,"Chi phí, cước phí",Hán Việt: Liệu kim
674,Kanji N4 trọng tâm (Danh từ),荷物,にもつ,nimotsu,"Hành lý, hàng hóa",Hán Việt: Hà vật
675,Kanji N4 trọng tâm (Danh từ),受付,うけつけ,uketsuke,Quầy tiếp tân,Hán Việt: Thụ phó
676,Kanji N4 trọng tâm (Danh từ),旅館,りょかん,ryokan,Nhà trọ kiểu Nhật,Hán Việt: Lữ quán
677,Kanji N4 trọng tâm (Danh từ),季節,きせつ,kisetsu,Mùa,Hán Việt: Quý tiết
678,Kanji N4 trọng tâm (Danh từ),最近,さいきん,saikin,Gần đây,Hán Việt: Tối cận
679,Kanji N4 trọng tâm (Danh từ),生活,せいかつ,seikatsu,Cuộc sống,Hán Việt: Sinh hoạt
680,Kanji N4 trọng tâm (Danh từ),習慣,しゅうかん,shūkan,Thói quen,Hán Việt: Tập quán
681,Kanji N4 trọng tâm (Động từ),運ぶ,はこぶ,hakobu,Vận chuyển,Hán Việt: Vận
682,Kanji N4 trọng tâm (Động từ),届く,とどく,todoku,Được giao đến,Hán Việt: Giới
683,Kanji N4 trọng tâm (Động từ),直す,なおす,naosu,Sửa chữa,Hán Việt: Trực
684,Kanji N4 trọng tâm (Động từ),治る,なおる,naoru,Khỏi bệnh,Hán Việt: Trị
685,Kanji N4 trọng tâm (Động từ),集める,あつめる,atsumeru,"Thu thập, tập hợp",Hán Việt: Tập
686,Kanji N4 trọng tâm (Động từ),変わる,かわる,kawaru,Thay đổi,Hán Việt: Biến
687,Kanji N4 trọng tâm (Động từ),迎える,むかえる,mukaeru,Đón,Hán Việt: Nghênh
688,Kanji N4 trọng tâm (Động từ),送る,おくる,okuru,"Gửi, tiễn",Hán Việt: Tống
689,Kanji N4 trọng tâm (Động từ),遅れる,おくれる,okureru,Đến muộn,Hán Việt: Trì
690,Kanji N4 trọng tâm (Động từ),調べる,しらべる,shiraberu,"Tra cứu, kiểm tra",Hán Việt: Điều
691,Kanji N4 trọng tâm (Tính từ),必要,ひつよう,hitsuyō,Cần thiết,Hán Việt: Tất yếu
692,Kanji N4 trọng tâm (Tính từ),大切,たいせつ,taisetsu,"Quan trọng, quý giá",Hán Việt: Đại thiết
693,Kanji N4 trọng tâm (Tính từ),安全,あんぜん,anzen,An toàn,Hán Việt: An toàn
694,Kanji N4 trọng tâm (Tính từ),残念,ざんねん,zannen,Đáng tiếc,Hán Việt: Tàn niệm
695,Kanji N4 thường ra thi,治す,なおす,naosu,Chữa bệnh,Hán Việt: Trị
696,Kanji N4 thường ra thi,予約,よやく,yoyaku,Đặt trước,Hán Việt: Dự ước
697,Kanji N4 thường ra thi,意味,いみ,imi,Ý nghĩa,Hán Việt: Ý vị
698,Kanji N4 thường ra thi,料理,りょうり,ryōri,"Món ăn, nấu ăn",Hán Việt: Liệu lý
699,Kanji N4 thường ra thi,集まる,あつまる,atsumaru,Tụ tập,Hán Việt: Tập
700,Kanji N4 thường ra thi,決まる,きまる,kimaru,Được quyết định,Hán Việt: Quyết
701,Kanji N4 thường ra thi,暑い,あつい,atsui,Thời tiết nóng,Hán Việt: Thử (nóng thời tiết)
702,Kanji N4 thường ra thi,熱い,あつい,atsui,Nóng (đồ vật/nước),Hán Việt: Nhiệt
703,Kanji N4 thường ra thi,厚い,あつい,atsui,Dày,Hán Việt: Hậu
704,Kanji N4 thường ra thi,寒い,さむい,samui,Thời tiết lạnh,Hán Việt: Hàn
705,Kanji N4 thường ra thi,冷たい,つめたい,tsumetai,Lạnh (chạm vào/đồ uống),Hán Việt: Lãnh
706,Kanji N4 thường ra thi,止まる,とまる,tomaru,Dừng lại,Hán Việt: Chỉ
707,Kanji N4 thường ra thi,泊まる,とまる,tomaru,Trọ qua đêm,Hán Việt: Bạc
708,Kanji N4 thường ra thi,通る,とおる,tōru,Đi qua,Hán Việt: Thông
709,Kanji N4 thường ra thi,通う,かよう,kayou,Đi lại thường xuyên,Hán Việt: Thông
710,Kanji N4 thường ra thi,渡る,わたる,wataru,Băng qua,Hán Việt: Độ
711,Kanji N4 thường ra thi,渡す,わたす,watasu,"Trao, đưa",Hán Việt: Độ
712,Kanji N4 thường ra thi,着る,きる,kiru,Mặc,Hán Việt: Trước
713,Kanji N4 thường ra thi,切る,きる,kiru,Cắt,Hán Việt: Thiết
714,Kanji N4 thường ra thi,着く,つく,tsuku,Đến nơi,Hán Việt: Trước
715,Kanji N4 thường ra thi,開く,あく,aku,Mở ra,Hán Việt: Khai
716,Kanji N4 thường ra thi,開ける,あける,akeru,Mở,Hán Việt: Khai
717,Kanji N4 thường ra thi,空く,すく,suku,"Vắng, trống",Hán Việt: Không
718,Kanji N4 thường ra thi,閉まる,しまる,shimaru,Đóng lại,Hán Việt: Bế
719,Kanji N4 thường ra thi,閉める,しめる,shimeru,Đóng,Hán Việt: Bế
720,Kanji N4 thường ra thi,始まる,はじまる,hajimaru,Bắt đầu,Hán Việt: Thủy
721,Kanji N4 thường ra thi,始める,はじめる,hajimeru,Bắt đầu làm,Hán Việt: Thủy
722,Kanji N4 thường ra thi,壊す,こわす,kowasu,Làm hỏng,Hán Việt: Hoại
723,Kanji N4 thường ra thi,落ちる,おちる,ochiru,Rơi,Hán Việt: Lạc
724,Kanji N4 thường ra thi,急ぐ,いそぐ,isogu,Vội vàng,Hán Việt: Cấp
725,Kanji N4 thường ra thi,特急,とっきゅう,tokkyū,Tàu tốc hành đặc biệt,Hán Việt: Đặc cấp
726,Kanji N4 thường ra thi,急行,きゅうこう,kyūkō,Tàu tốc hành,Hán Việt: Cấp hành
727,Kanji N4 thường ra thi,普通,ふつう,futsū,Bình thường,Hán Việt: Phổ thông
728,Kanji N4 thường ra thi,運転,うんてん,unten,Lái xe,Hán Việt: Vận chuyển
729,Kanji N4 thường ra thi,運動,うんどう,undō,Vận động,Hán Việt: Vận động
730,Kanji N4 thường ra thi,乗り換える,のりかえる,norikaeru,"Đổi tàu, xe",Hán Việt: Thừa – Hoán
731,Kanji N4 thường ra thi,出発,しゅっぱつ,shuppatsu,Khởi hành,Hán Việt: Xuất phát
732,Kanji N4 thường ra thi,到着,とうちゃく,tōchaku,Đến nơi,Hán Việt: Đáo trước
733,Kanji N4 thường ra thi,入院,にゅういん,nyūin,Nhập viện,Hán Việt: Nhập viện
734,Kanji N4 thường ra thi,退院,たいいん,taiin,Xuất viện,Hán Việt: Thoái viện
735,Kanji N4 thường ra thi,練習,れんしゅう,renshū,Luyện tập,Hán Việt: Luyện tập
736,Kanji N4 thường ra thi,復習,ふくしゅう,fukushū,Ôn bài,Hán Việt: Phục tập
737,Kanji N4 thường ra thi,予習,よしゅう,yoshū,Chuẩn bị bài trước,Hán Việt: Dự tập
738,Kanji N4 thường ra thi,宿題,しゅくだい,shukudai,Bài tập về nhà,Hán Việt: Túc đề
739,Kanji N4 thường ra thi,問題,もんだい,mondai,"Vấn đề, câu hỏi",Hán Việt: Vấn đề
740,Kanji N4 thường ra thi,答え,こたえ,kotae,Câu trả lời,Hán Việt: Đáp
741,Kanji N4 thường ra thi,覚える,おぼえる,oboeru,Ghi nhớ,Hán Việt: Giác
742,Kanji N4 thường ra thi,忘れる,わすれる,wasureru,Quên,Hán Việt: Vong
743,Kanji N4 thường ra thi,思い出す,おもいだす,omoidasu,Nhớ lại,Hán Việt: Tư – Xuất
744,Kanji N4 thường ra thi,習う,ならう,narau,Học,Hán Việt: Tập
745,Kanji N4 thường ra thi,慣れる,なれる,nareru,Quen với,Hán Việt: Quán
746,Kanji N4 thường ra thi,見つかる,みつかる,mitsukaru,Được tìm thấy,Hán Việt: Kiến
747,Kanji N4 thường ra thi,手伝う,てつだう,tetsudau,Giúp đỡ,Hán Việt: Thủ – Truyền
748,Kanji N4 thường ra thi,借りる,かりる,kariru,Mượn,Hán Việt: Tá
749,Kanji N4 thường ra thi,貸す,かす,kasu,Cho mượn,Hán Việt: Thải
750,Kanji N4 thường ra thi,返す,かえす,kaesu,Trả lại,Hán Việt: Phản
751,Kanji N4 thường ra thi,変える,かえる,kaeru,Thay đổi,Hán Việt: Biến
752,Kanji N4 thường ra thi,帰る,かえる,kaeru,Trở về,Hán Việt: Quy
753,Kanji N4 thường ra thi,丁寧,ていねい,teinei,"Lịch sự, cẩn thận",Hán Việt: Đinh ninh
754,Tủ JLPT N4 hay ra,だんだん,だんだん,dandan,"Dần dần, từng chút một",Thường đi với ～てくる / ～ていく (thay đổi từ từ)
755,Tủ JLPT N4 hay ra,すっかり,すっかり,sukkari,"Hoàn toàn, sạch trơn","Hay đi với 忘れる (quên sạch), 治る (khỏi hẳn), 変わる"
756,Tủ JLPT N4 hay ra,なかなか,なかなか,nakanaka,"Mãi mà không / Khá là","Đi với phủ định (～ない) = mãi không; khẳng định = khá lắm"
757,Tủ JLPT N4 hay ra,そろそろ,そろそろ,sorosoro,"Sắp sửa, đã đến lúc","Hay dùng khi sắp đi về (そろそろ失礼します) hoặc sắp bắt đầu"
758,Tủ JLPT N4 hay ra,もうすぐ,もうすぐ,mousugu,"Sắp, chẳng bao lâu nữa",Chỉ thời gian sắp tới gần (もうすぐ夏休みだ)
759,Tủ JLPT N4 hay ra,とうとう,とうとう,toutou,"Cuối cùng thì (kết quả)",Kết quả sau thời gian dài chờ đợi hoặc lo lắng
760,Tủ JLPT N4 hay ra,やはり,やはり,yahari,"Quả nhiên, đúng như nghĩ",Dạng lịch sự/văn viết của やっぱり (thường có trong đọc hiểu)
761,Tủ JLPT N4 hay ra,特に,とくに,tokuni,"Đặc biệt là",Hán Việt: Đặc — Nhấn mạnh 1 đối tượng nổi bật
762,Tủ JLPT N4 hay ra,もちろん,もちろん,mochiron,"Tất nhiên, dĩ nhiên",Đồng nghĩa thân mật hơn của 言うまでもなく
763,Tủ JLPT N4 hay ra,ぜひ,ぜひ,zehi,"Nhất định, rất mong",Thường chốt câu với ～たい / ～てください / ～てほしい
764,Tủ JLPT N4 hay ra,つい,つい,tsui,"Lỡ, vô tình",Hay đi với ～てしまった (lỡ làm ngoài ý muốn)
765,Tủ JLPT N4 hay ra,比べる,くらべる,kuraberu,So sánh,"Hán Việt: Tỷ (Tha động từ: AとBを比べる)"
766,Tủ JLPT N4 hay ra,心配,しんぱい,shinpai,Lo lắng,"Hán Việt: Tâm phối (心配する・心配をかける)"
767,Tủ JLPT N4 hay ra,欠席,けっせき,kesseki,Vắng mặt,"Hán Việt: Khiếm tịch ↔ Trái nghĩa: 出席 (có mặt)"
768,Tủ JLPT N4 hay ra,地震,じしん,jishin,Động đất,"Hán Việt: Địa chấn (地震が起きる・揺れる)"
769,Tủ JLPT N4 hay ra,預ける,あずける,azukeru,Gửi (nhờ giữ hộ),"Hán Việt: Dự (Bạn gửi cho ngân hàng/người khác giữ: ～に預ける)"
770,Tủ JLPT N4 hay ra,預かる,あずかる,azukaru,Giữ hộ (nhận giữ giúp),"Hán Việt: Dự (Mình nhận giữ giúp cho khách: ～を預かる)"
771,Tủ JLPT N4 hay ra,誘う,さそう,sasou,"Rủ rê, mời đi cùng",Hán Việt: Dụ (映画に誘う = rủ đi xem phim)
772,Tủ JLPT N4 hay ra,断る,ことわる,kotowaru,Từ chối,"Hán Việt: Đoạn (誘いを断る = từ chối lời rủ)"
773,Tủ JLPT N4 hay ra,褒める,ほめる,homeru,Khen ngợi,"Hán Việt: Bao ↔ Trái nghĩa: 叱る (mắng)"
774,Tủ JLPT N4 hay ra,叱る,しかる,shikaru,Quở mắng,"Hán Việt: Sất ↔ Trái nghĩa: 褒める (khen)"
775,Tủ JLPT N4 hay ra,謝る,あやまる,ayamaru,Xin lỗi,"Hán Việt: Tạ (lỗi). Nhóm 1 (V-ru nhưng chia あやまります)"
776,Tủ JLPT N4 hay ra,紹介,しょうかい,shoukai,Giới thiệu,"Hán Việt: Thiệu giới (友達を紹介する)"
777,Tủ JLPT N4 hay ra,招待,しょうたい,shoutai,Mời (tiệc/sự kiện),"Hán Việt: Chiêu đãi (結婚式に招待する)"
778,Tủ JLPT N4 hay ra,案内,あんない,annai,"Hướng dẫn, dẫn đường","Hán Việt: Án nội (駅まで案内する)"
779,Tủ JLPT N4 hay ra,確認,かくにん,kakunin,Xác nhận,"Hán Việt: Xác nhận (メールを確認する)"
780,Tủ JLPT N4 hay ra,アルバイト,アルバイト,arubaito,"Việc làm thêm (part-time)",Từ vay mượn rất hay xuất hiện trong câu hỏi hội thoại/đọc hiểu N4
`;

function parseCSVLine(line) {
  const result = [];
  let cur = '';
  let inQuotes = false;
  for (let i = 0; i < line.length; i++) {
    const ch = line[i];
    if (ch === '"') {
      if (inQuotes && line[i + 1] === '"') {
        cur += '"';
        i++;
      } else {
        inQuotes = !inQuotes;
      }
    } else if (ch === ',' && !inQuotes) {
      result.push(cur.trim());
      cur = '';
    } else {
      cur += ch;
    }
  }
  result.push(cur.trim());
  return result;
}

const VOCAB_DATA = RAW_VOCAB_CSV
  .trim()
  .split(/\r?\n/)
  .map((line) => {
    const cols = parseCSVLine(line);
    if (cols.length < 6) return null;
    const id = parseInt(cols[0], 10);
    return {
      id,
      pack: Math.ceil(id / 20),
      topic: cols[1],
      jp: cols[2],
      kana: cols[3],
      romaji: cols[4],
      meaning: cols[5],
      note: cols[6] || ''
    };
  })
  .filter(Boolean);

// Bộ 145 từ JLPT N4 thông dụng & hay ra thi gần đây (tách riêng để ôn trọng tâm)
const COMMON_VOCAB_IDS = [
  657,658,557,659,660,661,662,663,60,664,665,666,667,668,669,670,554,132,671,672,
  673,674,675,676,479,677,678,506,679,680,472,681,682,683,684,550,685,579,686,283,
  523,687,688,689,690,691,692,154,693,694,695,169,440,696,697,698,699,700,701,702,
  703,704,705,706,707,708,709,710,711,712,713,714,715,716,717,718,719,720,721,516,
  722,723,524,724,330,725,726,727,728,729,730,731,732,733,734,735,736,737,738,739,
  740,58,741,742,743,744,745,428,580,746,651,747,748,749,750,751,752,753,
  754,755,756,757,758,759,760,761,762,763,764,765,766,767,768,769,770,771,772,773,
  774,775,776,777,778,779,780
];

// Danh sách từ vựng ưu tiên hay ra trong đề JLPT N4 gần đây (Phó từ, Động từ hay bẫy, Từ dùng trong câu)
const HOT_VOCAB_IDS = [
  228,283,306,428,432,516,523,524,528,545,550,557,579,580,583,651,
  657,658,664,665,666,668,671,680,682,683,684,685,686,690,691,692,
  693,696,699,700,722,731,732,746,751,753,
  754,755,756,757,758,759,760,761,762,763,764,765,766,767,768,769,
  770,771,772,773,774,775,776,777,778,779,780
];

window.VOCAB_DATA = VOCAB_DATA;
window.COMMON_VOCAB_IDS = COMMON_VOCAB_IDS;
window.HOT_VOCAB_IDS = HOT_VOCAB_IDS;
