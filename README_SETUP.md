# 🎮 Trang Web Tặng 8/3 - Pixel Art

Một trang web cute theo phong cách **Retro Arcade Romance** để tặng người yêu dịp 8/3, bao gồm trình phát nhạc và khung ảnh đẹp mắt.

## 🎨 Thiết Kế

**Phong Cách:** Retro Arcade + Romantic Vibes

- **Màu Sắc Chính:** Hot Pink (#FF1493), Electric Purple (#9D00FF), Cyan (#00FFFF)
- **Nền:** Deep Navy (#0A0E27) với hiệu ứng starfield
- **Font:** Press Start 2P (tiêu đề), Poppins (nội dung)
- **Hiệu Ứng:** Neon glow, pixel hearts, CRT scan lines, floating animations

## 📋 Cấu Trúc Thư Mục

```
gift-8-3-pixel-art/
├── client/
│   ├── public/
│   │   ├── playlist.json          ← Danh sách nhạc
│   │   ├── song1.mp3              ← Các file nhạc
│   │   ├── song2.mp3
│   │   └── ...
│   ├── src/
│   │   ├── components/
│   │   │   ├── MusicPlayer.tsx    ← Trình phát nhạc
│   │   │   ├── PhotoFrame.tsx     ← Khung ảnh
│   │   │   └── PixelHeart.tsx     ← Trái tim hoạt ảnh
│   │   ├── pages/
│   │   │   └── Home.tsx           ← Trang chính
│   │   ├── App.tsx
│   │   └── index.css              ← Styles pixel art
│   └── index.html
└── README_SETUP.md                ← File này
```

## 🚀 Hướng Dẫn Sử Dụng

### 1. Thêm Nhạc

**Bước 1:** Chuẩn bị file nhạc
- Chuyển đổi nhạc sang định dạng MP3
- Đặt các file trong thư mục `client/public/`
- Ví dụ: `song1.mp3`, `song2.mp3`, v.v.

**Bước 2:** Cập nhật `client/public/playlist.json`

```json
[
  {
    "id": "1",
    "title": "Tên Bài Hát",
    "artist": "Tên Nghệ Sĩ",
    "path": "/song1.mp3"
  },
  {
    "id": "2",
    "title": "Tên Bài Hát 2",
    "artist": "Tên Nghệ Sĩ",
    "path": "/song2.mp3"
  }
]
```

### 2. Thay Đổi Ảnh

Mở file `client/src/pages/Home.tsx` và tìm phần "Photo Gallery":

```tsx
<PhotoFrame
  imageUrl="https://your-image-url.jpg"
  caption="Tên Kỷ Niệm"
  borderColor="pink"  // pink, purple, cyan, gold
/>
```

**Các tùy chọn khung ảnh:**
- `borderColor="pink"` - Khung hồng neon
- `borderColor="purple"` - Khung tím neon
- `borderColor="cyan"` - Khung xanh neon
- `borderColor="gold"` - Khung vàng

### 3. Chỉnh Sửa Lời Nhắn

Trong file `client/src/pages/Home.tsx`, tìm phần "Message Section":

```tsx
<p className="text-center text-sm leading-relaxed text-pink-200">
  <span className="block mb-2">💕 Em yêu 💕</span>
  Cảm ơn em đã xuất hiện trong cuộc đời tôi.
  Mỗi ngày bên em đều là một kỷ niệm đẹp.
  Chúc em một ngày 8/3 thật tuyệt vời!
</p>
```

### 4. Tùy Chỉnh Màu Sắc

Mở file `client/src/index.css` và tìm phần `:root`:

```css
:root {
  /* Retro Arcade Romance Color Palette */
  --primary: #FF1493;           /* Hot Pink */
  --sidebar-primary: #9D00FF;   /* Electric Purple */
  --background: #0A0E27;        /* Deep Navy */
  --foreground: #FFE5F0;        /* Light Pink */
  /* ... các màu khác ... */
}
```

## 🎵 Hỗ Trợ Định Dạng Âm Thanh

Trình phát nhạc hỗ trợ các định dạng:
- MP3 (.mp3)
- WAV (.wav)
- OGG (.ogg)
- FLAC (.flac)

## 🎮 Các Tính Năng

✨ **Trình Phát Nhạc:**
- Phát/Tạm dừng
- Bài trước/Bài tiếp theo
- Thanh tiến độ
- Hiển thị thời gian
- Danh sách bài hát

🖼️ **Khung Ảnh:**
- 4 vùng hiển thị ảnh
- 4 kiểu khung ảnh khác nhau
- Hiệu ứng hover mượt mà
- Chú thích ảnh

💕 **Hiệu Ứng Hoạt Ảnh:**
- Trái tim nổi
- Neon glow
- Pixel pulse
- CRT scan lines
- Starfield background

## 💻 Phát Triển

### Cài Đặt Dependencies

```bash
cd gift-8-3-pixel-art
pnpm install
```

### Chạy Dev Server

```bash
pnpm dev
```

Truy cập: `http://localhost:3000`

### Build Production

```bash
pnpm build
```

## 🎨 Tùy Chỉnh Nâng Cao

### Thêm Hiệu Ứng Hoạt Ảnh Mới

Trong `client/src/index.css`, thêm keyframes mới:

```css
@keyframes customEffect {
  0% {
    transform: scale(1);
  }
  50% {
    transform: scale(1.1);
  }
  100% {
    transform: scale(1);
  }
}

.custom-class {
  animation: customEffect 2s ease-in-out infinite;
}
```

### Thay Đổi Font

Trong `client/index.html`, cập nhật Google Fonts:

```html
<link href="https://fonts.googleapis.com/css2?family=YourFont:wght@400;700&display=swap" rel="stylesheet" />
```

Sau đó cập nhật trong `client/src/index.css`:

```css
body {
  font-family: 'YourFont', sans-serif;
}
```

## 📱 Responsive Design

Trang web được tối ưu hóa cho:
- 📱 Mobile (320px+)
- 📱 Tablet (768px+)
- 💻 Desktop (1024px+)

## 🔧 Troubleshooting

**Nhạc không phát:**
- Kiểm tra đường dẫn file trong `playlist.json`
- Đảm bảo file MP3 nằm trong `client/public/`
- Kiểm tra console browser để xem lỗi

**Ảnh không hiển thị:**
- Kiểm tra URL ảnh có hợp lệ không
- Đảm bảo ảnh có thể truy cập công khai
- Thử dùng ảnh từ Unsplash hoặc Imgur

**Hiệu ứng hoạt ảnh không mượt:**
- Kiểm tra hiệu suất trình duyệt
- Giảm số lượng hiệu ứng hoạt ảnh đồng thời
- Cập nhật trình duyệt lên phiên bản mới nhất

## 💝 Ghi Chú

Trang web này được tạo với tình yêu dành tặng người yêu dịp 8/3. Hãy tùy chỉnh nó để làm cho nó trở nên đặc biệt và riêng tư nhất!

---

**Tạo với ❤️ bằng Pixel Art & Retro Arcade Style**
