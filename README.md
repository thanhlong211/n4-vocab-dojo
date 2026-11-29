# ⛩️ N4 Vocab Dojo — Interactive Japanese JLPT N4 Learning Web Game

Web game tương tác giúp học thuộc nhanh từ vựng, Hán tự (Kanji) theo bộ thủ và cấu trúc ngữ pháp **JLPT N4** dành cho người Việt — chạy thuần HTML/CSS/JS, không cần backend, lưu tiến độ tự động trên trình duyệt.

## ✨ Tính năng nổi bật
- **📚 753 từ vựng N4** tách sẵn 3 chế độ bộ từ:
  - **⭐ Bộ Thông dụng N4 (118 từ)**: Kanji quan trọng & từ thường ra thi.
  - **📘 Bộ gốc N4 (656 từ)**: 44 chủ đề đầy đủ.
  - **📚 Tất cả (753 từ)**: Ôn tổng hợp toàn diện.
- **🃏 Flashcard 3D theo chặng (10 / 15 / 20 từ)**:
  - Phát âm tiếng Nhật chuẩn (`ja-JP` Web Speech + Online TTS fallback), đọc chậm, đảo chiều Việt ↔ Nhật.
  - Tự động phân tích **Âm Hán Việt + Bộ thủ + Cấu tạo chữ Kanji + Mẹo chuyển vần Hán Việt → Âm Nhật** và nhãn **Tự/Tha động từ (`が` / `を`)** ngay mặt sau thẻ.
- **🎯 Trắc nghiệm thông minh (Quiz Game)**:
  - Thi tổng hợp theo **các chặng Flashcard đã hoàn thành**, theo bộ lọc, hoặc chế độ **⚡ Bẫy thi thật JLPT N4 (24 câu)** (bẫy trường âm `う`, biến âm ngắt `っ`, Tự/Tha động từ, cặp từ khóa ngữ pháp).
  - 5 kiểu câu hỏi (Nhật→Việt, Việt→Nhật, Kanji→Hiragana, Nghe→Việt, Hỗn hợp), chế độ Thử thách 3 mạng ❤️❤️❤️, ôn lại ngay các từ làm sai.
- **🈳 Bộ thủ & Kanji (558 chữ Kanji / 66 bộ thủ)**:
  - Phủ 100% chữ Hán trong kho từ, có bảng **12 quy tắc chuyển vần Hán Việt → Âm Nhật** và **Mini-game đố nhanh Bộ thủ**.
- **📐 60 Cấu trúc Ngữ pháp N4**:
  - 6 nhóm ngữ pháp cốt lõi kèm cách chia, ví dụ phát âm, Flashcard cấu trúc và Trắc nghiệm điền chỗ trống.
- **⚡ Ghép thẻ siêu tốc (Matching Game)** + **Giao diện Anime Sakuga (Dark/Light)** kèm hiệu ứng âm thanh nút bấm (Web Audio API) & Sakuga VFX Canvas.
- **📊 Google Analytics 4 Ready**: Gắn sẵn sự kiện học tập (`flashcard_mastered`, `stage_completed`, `quiz_completed`, `match_completed`, `jlpt_guide_opened`) trong `analytics.js`.

## 🚀 Chạy cục bộ
Mở trực tiếp tệp `index.html` trên trình duyệt (Chrome / Edge / Firefox) — không cần cài đặt hay build.

## 🛠️ Công nghệ sử dụng
- Vanilla JavaScript (ES6+), HTML5 Canvas (Sakuga VFX), CSS3 (3D Flip, Cel-Shaded UI, Dark/Light Theme)
- Web Audio API (Anime UI SFX), Web Speech API + TTS Fallback
- `localStorage` persistence + JSON Backup/Restore
- Google Analytics 4 (`gtag.js`) custom event tracking
