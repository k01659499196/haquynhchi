/*
 * LoveCounter - Đếm số ngày yêu nhau
 * Hiển thị pixel heart kèm số ngày
 */

import { useState, useEffect } from 'react';

interface LoveCounterProps {
  startDate?: string; // format: 'YYYY-MM-DD'
}

export default function LoveCounter({ startDate = '2024-01-01' }: LoveCounterProps) {
  const [days, setDays] = useState(0);

  useEffect(() => {
    const start = new Date(startDate);
    const now = new Date();
    const diff = Math.floor((now.getTime() - start.getTime()) / (1000 * 60 * 60 * 24));
    setDays(diff > 0 ? diff : 0);
  }, [startDate]);

  return (
    <div className="text-center">
      <div className="flex items-center justify-center gap-2 mb-1">
        <span className="text-pink-500" style={{ animation: 'pixelPulse 1.5s ease-in-out infinite' }}>
          ❤️
        </span>
        <span
          className="pixel-font text-2xl text-pink-400"
          style={{ textShadow: '0 0 10px #FF1493, 0 0 20px #FF1493' }}
        >
          {days}
        </span>
        <span className="text-pink-500" style={{ animation: 'pixelPulse 1.5s ease-in-out infinite', animationDelay: '0.5s' }}>
          ❤️
        </span>
      </div>
      <p className="text-xs text-pink-300">ngày bên nhau</p>
      <p className="text-xs text-gray-500 mt-1">Từ {new Date(startDate).toLocaleDateString('vi-VN')}</p>
    </div>
  );
}
