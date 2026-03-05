/*
 * PixelMagicForest - Background component
 * Design: Magic forest pixel art background image
 * Features: Fireflies, falling petals, water ripples
 * NO extra rabbit sprite - the rabbit is already in the background image
 */

const BG_URL = 'https://d2xsxph8kpxj0f.cloudfront.net/310519663061691608/LXbh5u5xrhxusEzBpNyL4R/magic-forest-bg-KhKa4CTTkDBeDz4HaqEbxb.png';

export default function PixelMagicForest() {
  return (
    <div className="fixed inset-0 w-full h-full overflow-hidden" style={{ zIndex: 0 }}>
      {/* Main Background Image */}
      <div
        className="absolute inset-0 w-full h-full"
        style={{
          backgroundImage: `url(${BG_URL})`,
          backgroundSize: 'cover',
          backgroundPosition: 'center bottom',
          backgroundRepeat: 'no-repeat',
          imageRendering: 'pixelated',
        }}
      />

      {/* ===== FIREFLIES ===== */}
      <div className="absolute inset-0 pointer-events-none" style={{ zIndex: 2 }}>
        {Array.from({ length: 12 }).map((_, i) => (
          <div
            key={`firefly-${i}`}
            className="absolute rounded-full"
            style={{
              width: i % 3 === 0 ? '6px' : '4px',
              height: i % 3 === 0 ? '6px' : '4px',
              background: i % 2 === 0 ? '#FFD700' : '#ADFF2F',
              boxShadow: i % 2 === 0
                ? '0 0 8px #FFD700, 0 0 16px #FFD700'
                : '0 0 8px #ADFF2F, 0 0 16px #ADFF2F',
              top: `${15 + (i * 7) % 55}%`,
              left: `${5 + (i * 11) % 90}%`,
              animation: `firefly${i % 4} ${3 + (i % 3)}s ease-in-out infinite`,
              animationDelay: `${(i * 0.4)}s`,
            }}
          />
        ))}
      </div>

      {/* ===== FALLING FLOWER PETALS ===== */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden" style={{ zIndex: 3 }}>
        {Array.from({ length: 15 }).map((_, i) => (
          <div
            key={`petal-${i}`}
            className="absolute"
            style={{
              width: i % 3 === 0 ? '8px' : '6px',
              height: i % 3 === 0 ? '8px' : '6px',
              background: ['#FFB6C1', '#FF69B4', '#FFFFFF', '#FFC0CB', '#FFE4E1'][i % 5],
              borderRadius: '50% 0 50% 50%',
              left: `${(i * 7.5) % 100}%`,
              top: '-10px',
              opacity: 0.8,
              animation: `petalFall ${5 + (i % 4) * 2}s linear infinite`,
              animationDelay: `${(i * 0.7)}s`,
            }}
          />
        ))}
      </div>

      {/* ===== WATER SHIMMER EFFECT ===== */}
      <div
        className="absolute bottom-0 left-0 w-full pointer-events-none"
        style={{
          height: '25%',
          zIndex: 2,
        }}
      >
        {Array.from({ length: 8 }).map((_, i) => (
          <div
            key={`shimmer-${i}`}
            className="absolute"
            style={{
              width: `${20 + (i % 3) * 10}px`,
              height: '2px',
              background: 'rgba(135, 206, 250, 0.5)',
              borderRadius: '50%',
              bottom: `${10 + (i * 8) % 50}%`,
              left: `${(i * 13) % 95}%`,
              animation: `waterShimmer ${2 + (i % 3)}s ease-in-out infinite`,
              animationDelay: `${(i * 0.3)}s`,
            }}
          />
        ))}
      </div>

      {/* Subtle overlay for readability */}
      <div
        className="absolute inset-0"
        style={{
          background: 'linear-gradient(to bottom, rgba(0,0,0,0.1) 0%, rgba(0,0,0,0.02) 40%, rgba(0,0,0,0.08) 100%)',
          zIndex: 4,
        }}
      />

      {/* ===== CSS ANIMATIONS ===== */}
      <style>{`
        /* Firefly paths - 4 different patterns */
        @keyframes firefly0 {
          0%, 100% { transform: translate(0, 0); opacity: 0.3; }
          25% { transform: translate(20px, -15px); opacity: 1; }
          50% { transform: translate(-10px, -30px); opacity: 0.6; }
          75% { transform: translate(15px, -10px); opacity: 1; }
        }
        @keyframes firefly1 {
          0%, 100% { transform: translate(0, 0); opacity: 0.5; }
          25% { transform: translate(-25px, -20px); opacity: 1; }
          50% { transform: translate(15px, -35px); opacity: 0.4; }
          75% { transform: translate(-20px, -15px); opacity: 0.9; }
        }
        @keyframes firefly2 {
          0%, 100% { transform: translate(0, 0); opacity: 0.4; }
          25% { transform: translate(30px, -10px); opacity: 0.8; }
          50% { transform: translate(-20px, -25px); opacity: 1; }
          75% { transform: translate(10px, -20px); opacity: 0.5; }
        }
        @keyframes firefly3 {
          0%, 100% { transform: translate(0, 0); opacity: 0.6; }
          25% { transform: translate(-15px, -25px); opacity: 0.3; }
          50% { transform: translate(25px, -15px); opacity: 1; }
          75% { transform: translate(-10px, -30px); opacity: 0.7; }
        }

        /* Falling petals */
        @keyframes petalFall {
          0% {
            transform: translateY(-10px) rotate(0deg) translateX(0px);
            opacity: 0;
          }
          10% {
            opacity: 0.8;
          }
          100% {
            transform: translateY(100vh) rotate(720deg) translateX(80px);
            opacity: 0;
          }
        }

        /* Water shimmer */
        @keyframes waterShimmer {
          0%, 100% {
            opacity: 0.2;
            transform: scaleX(1);
          }
          50% {
            opacity: 0.7;
            transform: scaleX(1.5);
          }
        }
      `}</style>
    </div>
  );
}
