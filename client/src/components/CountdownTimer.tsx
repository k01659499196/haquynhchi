/*
 * CountdownTimer - Đếm ngược/đếm lên từ ngày 8/3
 * Hiển thị thời gian đến hoặc từ ngày 8/3
 */

import { useState, useEffect } from 'react';

export default function CountdownTimer() {
  const [timeData, setTimeData] = useState({
    days: 0,
    hours: 0,
    minutes: 0,
    seconds: 0,
    isPast: false,
  });

  useEffect(() => {
    const calculateTime = () => {
      const now = new Date();
      const currentYear = now.getFullYear();
      let targetDate = new Date(currentYear, 2, 8); // March 8

      // If March 8 has passed this year, check if we're still on March 8
      if (now > targetDate) {
        const endOfMarch8 = new Date(currentYear, 2, 8, 23, 59, 59);
        if (now <= endOfMarch8) {
          // It's March 8 today!
          setTimeData({ days: 0, hours: 0, minutes: 0, seconds: 0, isPast: false });
          return;
        }
        // Already past, show time since
        const diff = now.getTime() - targetDate.getTime();
        const days = Math.floor(diff / (1000 * 60 * 60 * 24));
        const hours = Math.floor((diff % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
        const minutes = Math.floor((diff % (1000 * 60 * 60)) / (1000 * 60));
        const seconds = Math.floor((diff % (1000 * 60)) / 1000);
        setTimeData({ days, hours, minutes, seconds, isPast: true });
      } else {
        // Countdown to March 8
        const diff = targetDate.getTime() - now.getTime();
        const days = Math.floor(diff / (1000 * 60 * 60 * 24));
        const hours = Math.floor((diff % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
        const minutes = Math.floor((diff % (1000 * 60 * 60)) / (1000 * 60));
        const seconds = Math.floor((diff % (1000 * 60)) / 1000);
        setTimeData({ days, hours, minutes, seconds, isPast: false });
      }
    };

    calculateTime();
    const interval = setInterval(calculateTime, 1000);
    return () => clearInterval(interval);
  }, []);

  const boxes = [
    { value: timeData.days, label: 'Ngày' },
    { value: timeData.hours, label: 'Giờ' },
    { value: timeData.minutes, label: 'Phút' },
    { value: timeData.seconds, label: 'Giây' },
  ];

  return (
    <div className="text-center">
      <p className="pixel-font text-xs text-cyan-300 mb-3"
        style={{ textShadow: '0 0 5px #00FFFF', fontSize: '0.6rem' }}
      >
        {timeData.isPast
          ? '🎉 8/3 ĐÃ QUA ĐƯỢC'
          : timeData.days === 0 && timeData.hours === 0 && timeData.minutes === 0
            ? '🎉 HÔM NAY LÀ 8/3!'
            : '⏰ ĐẾM NGƯỢC ĐẾN 8/3'
        }
      </p>
      <div className="flex justify-center gap-2">
        {boxes.map((box) => (
          <div
            key={box.label}
            className="flex flex-col items-center"
          >
            <div
              className="w-14 h-14 flex items-center justify-center rounded-lg pixel-font text-lg text-pink-400"
              style={{
                background: 'rgba(10, 14, 39, 0.9)',
                border: '2px solid #FF1493',
                boxShadow: '0 0 10px rgba(255, 20, 147, 0.3)',
                textShadow: '0 0 8px #FF1493',
              }}
            >
              {String(box.value).padStart(2, '0')}
            </div>
            <span className="text-xs text-gray-400 mt-1">{box.label}</span>
          </div>
        ))}
      </div>
    </div>
  );
}
