import { useEffect, useState } from 'react';

interface PixelHeartProps {
  size?: 'sm' | 'md' | 'lg';
  animated?: boolean;
  floating?: boolean;
}

const sizeMap = {
  sm: 'w-4 h-4',
  md: 'w-8 h-8',
  lg: 'w-12 h-12',
};

export default function PixelHeart({
  size = 'md',
  animated = true,
  floating = false,
}: PixelHeartProps) {
  const [style, setStyle] = useState({});

  useEffect(() => {
    if (floating) {
      const randomDelay = Math.random() * 2;
      const randomDuration = 3 + Math.random() * 2;
      setStyle({
        animation: `floatPixel ${randomDuration}s ease-in-out infinite`,
        animationDelay: `${randomDelay}s`,
      });
    }
  }, [floating]);

  return (
    <svg
      viewBox="0 0 24 24"
      fill="currentColor"
      className={`${sizeMap[size]} text-pink-500 ${
        animated ? 'pixel-heart' : ''
      } ${floating ? 'float-pixel' : ''}`}
      style={style}
    >
      <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z" />
    </svg>
  );
}
