/*
 * Home Page - Pixel Art 8/3 Gift
 * Design: Retro Arcade Romance with Magic Forest background
 * Features: Music player, photo gallery, typewriter message, diary button
 */

import { useState, useEffect } from 'react';
import { useLocation } from 'wouter';
import { BookOpen } from 'lucide-react';
import MusicPlayer from '@/components/MusicPlayer';
import PhotoFrame from '@/components/PhotoFrame';
import PixelHeart from '@/components/PixelHeart';
import PixelMagicForest from '@/components/PixelMagicForest';
import TypewriterText from '@/components/TypewriterText';

interface Song {
  id: string;
  title: string;
  artist: string;
  path: string;
}

export default function Home() {
  const [, navigate] = useLocation();
  const [songs, setSongs] = useState<Song[]>([]);
  const [loading, setLoading] = useState(true);
  const [showMessage, setShowMessage] = useState(false);

  useEffect(() => {
    const loadSongs = async () => {
      try {
        const response = await fetch('/playlist.json');
        if (response.ok) {
          const data = await response.json();
          setSongs(data);
        } else {
          setSongs([
            { id: '1', title: 'Bài Hát 1', artist: 'Nghệ sĩ', path: '/song1.mp3' },
            { id: '2', title: 'Bài Hát 2', artist: 'Nghệ sĩ', path: '/song2.mp3' },
          ]);
        }
      } catch {
        setSongs([
          { id: '1', title: 'Bài Hát 1', artist: 'Nghệ sĩ', path: '/song1.mp3' },
        ]);
      } finally {
        setLoading(false);
      }
    };
    loadSongs();

    const timer = setTimeout(() => setShowMessage(true), 1500);
    return () => clearTimeout(timer);
  }, []);

  return (
    <div className="min-h-screen relative overflow-hidden">
      {/* Pixel Magic Forest Background */}
      <PixelMagicForest />

      {/* Floating Decorative Hearts */}
      {[
        { top: '8%', left: '5%', size: 'lg' as const, opacity: 0.4 },
        { top: '25%', left: '92%', size: 'md' as const, opacity: 0.3 },
        { top: '60%', left: '8%', size: 'lg' as const, opacity: 0.35 },
        { top: '75%', left: '88%', size: 'md' as const, opacity: 0.4 },
        { top: '45%', left: '50%', size: 'sm' as const, opacity: 0.25 },
      ].map((heart, i) => (
        <div
          key={`heart-${i}`}
          className="fixed pointer-events-none z-30"
          style={{ top: heart.top, left: heart.left, opacity: heart.opacity }}
        >
          <PixelHeart size={heart.size} floating />
        </div>
      ))}

      {/* Main Content */}
      <div className="relative z-20 min-h-screen flex flex-col">

        {/* ===== HEADER SECTION ===== */}
        <header className="pt-8 pb-4 text-center px-4">
          <div
            className="inline-block px-6 sm:px-10 py-6 rounded-xl"
            style={{
              background: 'rgba(10, 14, 39, 0.8)',
              backdropFilter: 'blur(10px)',
              border: '3px solid #FF1493',
              boxShadow: '0 0 25px rgba(255, 20, 147, 0.4), inset 0 0 25px rgba(255, 20, 147, 0.08)',
            }}
          >
            <div className="mb-3 flex justify-center gap-2">
              <PixelHeart size="md" animated />
              <PixelHeart size="lg" animated />
              <PixelHeart size="md" animated />
            </div>
            <h1
              className="pixel-font text-pink-400 mb-3"
              style={{
                fontSize: 'clamp(1.2rem, 5vw, 2.8rem)',
                textShadow: '0 0 10px #FF1493, 0 0 20px #FF1493, 0 0 40px #9D00FF',
                animation: 'pixelPulse 2s ease-in-out infinite',
              }}
            >
              HAPPY 8/3
            </h1>
            <p
              className="text-cyan-300 text-sm md:text-base font-light tracking-wider"
              style={{ textShadow: '0 0 8px #00FFFF' }}
            >
              ✨ Tặng vợ iuu  ✨
            </p>
          </div>
        </header>

        {/* ===== MAIN CONTENT ===== */}
        <main className="flex-1 container max-w-6xl mx-auto px-4 pb-8">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-5">

            {/* ===== LEFT COLUMN - Diary Button + Music ===== */}
            <div className="lg:col-span-1 space-y-5">
              <div className="sticky top-4 space-y-5">

                {/* Diary Button */}
                <button
                  onClick={() => navigate('/diary')}
                  className="w-full rounded-xl p-5 transition-all duration-300 hover:scale-[1.03] active:scale-95 group"
                  style={{
                    background: 'rgba(10, 14, 39, 0.85)',
                    backdropFilter: 'blur(10px)',
                    border: '3px solid #FFD700',
                    boxShadow: '0 0 20px rgba(255, 215, 0, 0.3)',
                  }}
                >
                  <div className="flex items-center justify-center gap-3 mb-2">
                    <BookOpen
                      size={28}
                      className="text-yellow-400 transition-transform duration-300 group-hover:rotate-12"
                      style={{ filter: 'drop-shadow(0 0 6px #FFD700)' }}
                    />
                    <span
                      className="pixel-font text-yellow-400"
                      style={{
                        fontSize: '0.7rem',
                        textShadow: '0 0 8px #FFD700',
                      }}
                    >
                      NHẬT KÝ
                    </span>
                  </div>
                  <p className="text-yellow-200 text-xs text-center opacity-80">
                      Viết linh tinh vào đây nhee :)) 📖
                  </p>
                  <div className="flex justify-center mt-2 gap-1">
                    <span className="w-1.5 h-1.5 rounded-full bg-yellow-400 animate-pulse" />
                    <span className="w-1.5 h-1.5 rounded-full bg-yellow-400 animate-pulse" style={{ animationDelay: '0.3s' }} />
                    <span className="w-1.5 h-1.5 rounded-full bg-yellow-400 animate-pulse" style={{ animationDelay: '0.6s' }} />
                  </div>
                </button>

                {/* Music Title */}
                <div className="text-center">
                  <span
                    className="pixel-font text-xs text-pink-400 inline-block px-4 py-2 rounded-lg"
                    style={{
                      background: 'rgba(10, 14, 39, 0.85)',
                      border: '2px solid #FF1493',
                      boxShadow: '0 0 10px rgba(255, 20, 147, 0.3)',
                      textShadow: '0 0 5px #FF1493',
                      fontSize: '0.6rem',
                    }}
                  >
                    ♫ MUSIC ♫
                  </span>
                </div>

                {/* Music Player */}
                <div
                  className="rounded-xl overflow-hidden"
                  style={{
                    background: 'rgba(10, 14, 39, 0.88)',
                    backdropFilter: 'blur(10px)',
                    border: '3px solid #FF1493',
                    boxShadow: '0 0 15px rgba(255, 20, 147, 0.3), inset 0 0 15px rgba(255, 20, 147, 0.05)',
                  }}
                >
                  {!loading && songs.length > 0 ? (
                    <MusicPlayer songs={songs} />
                  ) : (
                    <div className="p-6 text-center">
                      <p className="text-gray-300 text-xs mb-3">
                        {loading ? 'Đang tải nhạc...' : 'Chưa có bài hát nào'}
                      </p>
                      <p className="text-gray-500 text-xs">
                        Đặt file nhạc (.mp3) trong thư mục public<br />
                        và cập nhật playlist.json
                      </p>
                    </div>
                  )}
                </div>
              </div>
            </div>

            {/* ===== RIGHT COLUMN - Gallery + Message ===== */}
            <div className="lg:col-span-2 space-y-5">

              {/* Gallery Title */}
              <div className="text-center">
                <span
                  className="pixel-font text-xs text-cyan-300 inline-block px-4 py-2 rounded-lg"
                  style={{
                    background: 'rgba(10, 14, 39, 0.85)',
                    border: '2px solid #00FFFF',
                    boxShadow: '0 0 10px rgba(0, 255, 255, 0.3)',
                    textShadow: '0 0 5px #00FFFF',
                    fontSize: '0.6rem',
                  }}
                >
                  ✧ Chi đây nè mọi người ✧
                </span>
              </div>

              {/* Photo Grid */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {[
                  {
                    url: '/anh1.jpg',
                    caption: 'Xinh vaiii :)))',
                    border: '#FF1493',
                    color: 'pink' as const,
                  },
                  {
                    url: '/anh2.jpg',
                    caption: 'Chê thử xem ?',
                    border: '#9D00FF',
                    color: 'purple' as const,
                  },
                  {
                    url: '/anh3.jpg',
                    caption: 'Mọi thứ hoá điên với chồng ngày hôm nay :))))',
                    border: '#00FFFF',
                    color: 'cyan' as const,
                  },
                  {
                    url: '/anh4.jpg',
                    caption: 'oi sòi oii dth vaiii',
                    border: '#FFD700',
                    color: 'gold' as const,
                  },
                ].map((photo, i) => (
                  <div
                    key={`photo-${i}`}
                    className="rounded-xl overflow-hidden p-3 transition-all duration-300 hover:scale-[1.03] hover:shadow-lg"
                    style={{
                      background: 'rgba(10, 14, 39, 0.85)',
                      backdropFilter: 'blur(8px)',
                      border: `3px solid ${photo.border}`,
                      boxShadow: `0 0 15px ${photo.border}40`,
                    }}
                  >
                    <PhotoFrame
                      imageUrl={photo.url}
                      caption={photo.caption}
                      borderColor={photo.color}
                    />
                  </div>
                ))}
              </div>

              {/* ===== LOVE MESSAGE with Typewriter ===== */}
              <div
                className="p-6 rounded-xl text-center"
                style={{
                  background: 'rgba(10, 14, 39, 0.88)',
                  backdropFilter: 'blur(12px)',
                  border: '3px solid #FF1493',
                  boxShadow: '0 0 25px rgba(255, 20, 147, 0.3), 0 0 50px rgba(157, 0, 255, 0.1)',
                }}
              >
                <div className="flex justify-center mb-3">
                  <PixelHeart size="md" animated />
                </div>

                <div className="pixel-font text-xs text-pink-400 mb-3"
                  style={{ textShadow: '0 0 8px #FF1493', fontSize: '0.65rem' }}
                >
                  💕 Hà Quỳnh Chi 💕
                </div>

                <div className="text-pink-200 text-sm md:text-base leading-relaxed min-h-[80px]">
                  {showMessage && (
                    <TypewriterText
                      text="Nhân dịp ngày 8 tháng 3 a có món quà tinh thần nho nhỏ tặng Chi <3 chúc Chi nuôn xinh đẹp rạng ngời , lúc nào cũng tươi vui . Mong là mỗi ngày củ aChi sẽ luôn vui vẻ và bớt áp lực, đặc biệt nà cố gắng chăm chỉ 3 tháng còn lại để đạt kết quả thi THPT tốt nhất nha , iuuu Chii 💕"
                      speed={100}
                    />
                  )}
                </div>

                <div className="flex justify-center mt-4 gap-2">
                  <PixelHeart size="sm" animated />
                  <PixelHeart size="md" animated />
                  <PixelHeart size="sm" animated />
                </div>
              </div>

              {/* ===== REASONS I LOVE YOU ===== */}
              <div
                className="p-5 rounded-xl"
                style={{
                  background: 'rgba(10, 14, 39, 0.85)',
                  backdropFilter: 'blur(10px)',
                  border: '3px solid #FFD700',
                  boxShadow: '0 0 15px rgba(255, 215, 0, 0.2)',
                }}
              >
                <div className="pixel-font text-xs text-yellow-400 mb-4 text-center"
                  style={{ textShadow: '0 0 5px #FFD700', fontSize: '0.6rem' }}
                >
                  ⭐ Oi sòi oii ⭐
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                  {[
                    '💖 Tiếng cười của Chi :))) hay khỏi bàn',
                    '💖 Hay làm a cười :3',
                    '💖 Bắn fifai hay ',
                    '💖 Luôn ở bên a',
                    '💖 Thít block a',
                    '💖 Tất cả mọi thứ ở Chi',
                  ].map((reason, i) => (
                    <div
                      key={`reason-${i}`}
                      className="px-3 py-2 rounded-lg text-sm text-pink-200 transition-all duration-300 hover:scale-105"
                      style={{
                        background: 'rgba(255, 20, 147, 0.1)',
                        border: '1px solid rgba(255, 20, 147, 0.2)',
                      }}
                    >
                      {reason}
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </main>

        {/* ===== FOOTER ===== */}
        <footer className="text-center py-5 px-4">
          <div
            className="inline-block px-6 py-3 rounded-lg"
            style={{
              background: 'rgba(10, 14, 39, 0.8)',
              backdropFilter: 'blur(6px)',
              border: '2px solid rgba(255, 20, 147, 0.3)',
            }}
          >
            <p className="text-gray-400 text-xs">💕 Hà Quỳnh Chi 💕</p>
            <p className="text-gray-500 text-xs mt-1">Happy 8/3 ✨</p>
          </div>
        </footer>
      </div>
    </div>
  );
}
