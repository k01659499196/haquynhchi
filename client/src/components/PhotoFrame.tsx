/*
 * PhotoFrame - Pixel art photo frame with neon border
 * Design: CRT-style frame with glow effect
 */

import { useState } from 'react';

interface PhotoFrameProps {
  imageUrl: string;
  caption?: string;
  borderColor?: 'pink' | 'purple' | 'cyan' | 'gold';
}

export default function PhotoFrame({
  imageUrl,
  caption,
  borderColor = 'pink',
}: PhotoFrameProps) {
  const [isLoaded, setIsLoaded] = useState(false);

  return (
    <div className="flex flex-col items-center gap-2">
      <div
        className={`relative overflow-hidden transition-all duration-500 ${
          isLoaded ? 'opacity-100' : 'opacity-50'
        }`}
      >
        {/* CRT scan line overlay */}
        <div
          className="absolute inset-0 pointer-events-none z-10"
          style={{
            background: 'repeating-linear-gradient(0deg, rgba(0,0,0,0.08), rgba(0,0,0,0.08) 1px, transparent 1px, transparent 2px)',
          }}
        />
        <img
          src={imageUrl}
          alt={caption || 'Photo'}
          onLoad={() => setIsLoaded(true)}
          className="w-full h-auto block"
          style={{ imageRendering: 'auto' }}
        />
      </div>
      {caption && (
        <p
          className="text-center pixel-font"
          style={{
            fontSize: '0.6rem',
            color: borderColor === 'pink' ? '#FF1493'
              : borderColor === 'purple' ? '#9D00FF'
              : borderColor === 'cyan' ? '#00FFFF'
              : '#FFD700',
            textShadow: `0 0 5px ${
              borderColor === 'pink' ? '#FF1493'
              : borderColor === 'purple' ? '#9D00FF'
              : borderColor === 'cyan' ? '#00FFFF'
              : '#FFD700'
            }`,
          }}
        >
          {caption}
        </p>
      )}
    </div>
  );
}
