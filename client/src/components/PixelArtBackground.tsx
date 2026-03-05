import { useEffect, useState } from 'react';

export default function PixelArtBackground() {
  const [time, setTime] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setTime(t => (t + 1) % 360);
    }, 50);
    return () => clearInterval(interval);
  }, []);

  // Tính toán vị trí của các phần tử hoạt ảnh
  const cloudOffset1 = (time * 0.5) % 100;
  const cloudOffset2 = ((time * 0.3) + 30) % 100;
  const birdOffset = (time * 1) % 100;
  const butterflyOffset = ((time * 0.7) + 50) % 100;

  return (
    <svg
      viewBox="0 0 1200 800"
      className="fixed top-0 left-0 w-full h-full"
      style={{ pointerEvents: 'none' }}
      preserveAspectRatio="xMidYMid slice"
    >
      {/* Sky Gradient Background */}
      <defs>
        <linearGradient id="skyGradient" x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stopColor="#87CEEB" />
          <stop offset="50%" stopColor="#E0F6FF" />
          <stop offset="100%" stopColor="#90EE90" />
        </linearGradient>

        <linearGradient id="sunGradient" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#FFD700" />
          <stop offset="100%" stopColor="#FFA500" />
        </linearGradient>
      </defs>

      {/* Background Sky */}
      <rect width="1200" height="800" fill="url(#skyGradient)" />

      {/* Sun */}
      <circle cx="1000" cy="100" r="60" fill="url(#sunGradient)" opacity="0.9" />
      <circle cx="1000" cy="100" r="65" fill="#FFD700" opacity="0.3" />

      {/* Clouds - Animated */}
      {/* Cloud 1 */}
      <g style={{ transform: `translateX(${cloudOffset1 * 8}px)` }}>
        <ellipse cx="100" cy="80" rx="40" ry="25" fill="#FFFFFF" opacity="0.8" />
        <ellipse cx="130" cy="75" rx="35" ry="20" fill="#FFFFFF" opacity="0.8" />
        <ellipse cx="70" cy="75" rx="30" ry="22" fill="#FFFFFF" opacity="0.8" />
      </g>

      {/* Cloud 2 */}
      <g style={{ transform: `translateX(${cloudOffset2 * 8}px)` }}>
        <ellipse cx="400" cy="120" rx="45" ry="28" fill="#FFFFFF" opacity="0.7" />
        <ellipse cx="440" cy="115" rx="40" ry="23" fill="#FFFFFF" opacity="0.7" />
        <ellipse cx="360" cy="115" rx="35" ry="25" fill="#FFFFFF" opacity="0.7" />
      </g>

      {/* Distant Mountains */}
      <polygon points="0,400 200,250 400,400" fill="#8B7355" opacity="0.6" />
      <polygon points="300,400 500,200 700,400" fill="#A0826D" opacity="0.6" />
      <polygon points="600,400 800,220 1000,400" fill="#8B7355" opacity="0.6" />
      <polygon points="900,400 1100,250 1200,400" fill="#A0826D" opacity="0.6" />

      {/* Grass Ground */}
      <rect y="400" width="1200" height="400" fill="#228B22" />

      {/* Grass Pattern */}
      <line x1="0" y1="410" x2="1200" y2="410" stroke="#1a6b1a" strokeWidth="2" opacity="0.5" />
      <line x1="0" y1="425" x2="1200" y2="425" stroke="#1a6b1a" strokeWidth="1" opacity="0.3" />

      {/* Left Tree - Large */}
      <g>
        {/* Trunk */}
        <rect x="80" y="500" width="40" height="180" fill="#8B4513" />
        {/* Foliage - Pixel Art Style */}
        <rect x="50" y="420" width="100" height="100" fill="#228B22" />
        <rect x="60" y="400" width="80" height="40" fill="#32CD32" />
        <rect x="70" y="380" width="60" height="30" fill="#228B22" />
      </g>

      {/* Right Tree - Medium */}
      <g>
        {/* Trunk */}
        <rect x="1050" y="520" width="35" height="160" fill="#8B4513" />
        {/* Foliage */}
        <rect x="1025" y="450" width="85" height="90" fill="#228B22" />
        <rect x="1035" y="430" width="65" height="35" fill="#32CD32" />
        <rect x="1045" y="410" width="45" height="25" fill="#228B22" />
      </g>

      {/* Middle Tree - Small */}
      <g>
        {/* Trunk */}
        <rect x="550" y="540" width="30" height="140" fill="#8B4513" />
        {/* Foliage */}
        <rect x="530" y="480" width="70" height="80" fill="#32CD32" />
        <rect x="540" y="460" width="50" height="30" fill="#228B22" />
      </g>

      {/* House - Left Side */}
      <g>
        {/* Wall */}
        <rect x="200" y="480" width="140" height="120" fill="#D2691E" />
        {/* Roof */}
        <polygon points="200,480 270,380 340,480" fill="#8B4513" />
        {/* Door */}
        <rect x="255" y="540" width="30" height="60" fill="#654321" />
        <circle cx="283" cy="570" r="3" fill="#FFD700" />
        {/* Window 1 */}
        <rect x="220" y="500" width="25" height="25" fill="#87CEEB" />
        <line x1="232.5" y1="500" x2="232.5" y2="525" stroke="#333" strokeWidth="1" />
        <line x1="220" y1="512.5" x2="245" y2="512.5" stroke="#333" strokeWidth="1" />
        {/* Window 2 */}
        <rect x="300" y="500" width="25" height="25" fill="#87CEEB" />
        <line x1="312.5" y1="500" x2="312.5" y2="525" stroke="#333" strokeWidth="1" />
        <line x1="300" y1="512.5" x2="325" y2="512.5" stroke="#333" strokeWidth="1" />
      </g>

      {/* House - Right Side */}
      <g>
        {/* Wall */}
        <rect x="900" y="490" width="130" height="110" fill="#CD853F" />
        {/* Roof */}
        <polygon points="900,490 965,390 1030,490" fill="#8B4513" />
        {/* Door */}
        <rect x="950" y="545" width="30" height="55" fill="#654321" />
        <circle cx="978" cy="572" r="3" fill="#FFD700" />
        {/* Window 1 */}
        <rect x="920" y="510" width="20" height="20" fill="#87CEEB" />
        <line x1="930" y1="510" x2="930" y2="530" stroke="#333" strokeWidth="1" />
        <line x1="920" y1="520" x2="940" y2="520" stroke="#333" strokeWidth="1" />
        {/* Window 2 */}
        <rect x="990" y="510" width="20" height="20" fill="#87CEEB" />
        <line x1="1000" y1="510" x2="1000" y2="530" stroke="#333" strokeWidth="1" />
        <line x1="990" y1="520" x2="1010" y2="520" stroke="#333" strokeWidth="1" />
      </g>

      {/* Fence */}
      <g>
        {/* Fence posts and rails */}
        <line x1="400" y1="580" x2="700" y2="580" stroke="#8B4513" strokeWidth="3" />
        <line x1="400" y1="600" x2="700" y2="600" stroke="#8B4513" strokeWidth="3" />
        <line x1="420" y1="560" x2="420" y2="620" stroke="#8B4513" strokeWidth="2" />
        <line x1="460" y1="560" x2="460" y2="620" stroke="#8B4513" strokeWidth="2" />
        <line x1="500" y1="560" x2="500" y2="620" stroke="#8B4513" strokeWidth="2" />
        <line x1="540" y1="560" x2="540" y2="620" stroke="#8B4513" strokeWidth="2" />
        <line x1="580" y1="560" x2="580" y2="620" stroke="#8B4513" strokeWidth="2" />
        <line x1="620" y1="560" x2="620" y2="620" stroke="#8B4513" strokeWidth="2" />
        <line x1="660" y1="560" x2="660" y2="620" stroke="#8B4513" strokeWidth="2" />
      </g>

      {/* Flowers - Decorative */}
      <g>
        {/* Flower 1 */}
        <circle cx="350" cy="630" r="3" fill="#FF69B4" />
        <circle cx="345" cy="625" r="2" fill="#FF1493" />
        <circle cx="355" cy="625" r="2" fill="#FF1493" />
        <circle cx="350" cy="620" r="2" fill="#FF1493" />
        <circle cx="350" cy="630" r="2" fill="#FFD700" />
      </g>

      <g>
        {/* Flower 2 */}
        <circle cx="750" cy="640" r="3" fill="#FF69B4" />
        <circle cx="745" cy="635" r="2" fill="#FF1493" />
        <circle cx="755" cy="635" r="2" fill="#FF1493" />
        <circle cx="750" cy="630" r="2" fill="#FF1493" />
        <circle cx="750" cy="640" r="2" fill="#FFD700" />
      </g>

      {/* Bird - Animated */}
      <g style={{ transform: `translateX(${birdOffset * 10}px)` }}>
        <ellipse cx="150" cy="200" rx="12" ry="8" fill="#333333" />
        <polygon points="160,200 165,198 165,202" fill="#FF6347" />
        {/* Wings */}
        <path d="M 145 200 Q 140 195 138 200" stroke="#333333" strokeWidth="2" fill="none" />
        <path d="M 155 200 Q 160 195 162 200" stroke="#333333" strokeWidth="2" fill="none" />
      </g>

      {/* Butterfly - Animated */}
      <g style={{ transform: `translateX(${butterflyOffset * 6}px) translateY(${Math.sin(time * 0.05) * 30}px)` }}>
        <circle cx="600" cy="300" r="2" fill="#FF69B4" />
        {/* Left wings */}
        <ellipse cx="590" cy="295" rx="8" ry="12" fill="#FF1493" opacity="0.8" />
        {/* Right wings */}
        <ellipse cx="610" cy="295" rx="8" ry="12" fill="#FF1493" opacity="0.8" />
        {/* Bottom wings */}
        <ellipse cx="590" cy="310" rx="6" ry="8" fill="#FFB6C1" opacity="0.8" />
        <ellipse cx="610" cy="310" rx="6" ry="8" fill="#FFB6C1" opacity="0.8" />
      </g>

      {/* Chicken - Animated */}
      <g style={{ transform: `translateX(${(time * 0.3) % 100 * 8}px)` }}>
        <ellipse cx="450" cy="650" rx="15" ry="12" fill="#FFD700" />
        <circle cx="460" cy="640" r="8" fill="#FFD700" />
        <polygon points="465,640 470,638 468,642" fill="#FF6347" />
        <circle cx="462" cy="638" r="2" fill="#000" />
        {/* Legs */}
        <line x1="450" y1="662" x2="450" y2="675" stroke="#FF6347" strokeWidth="2" />
        <line x1="458" y1="662" x2="458" y2="675" stroke="#FF6347" strokeWidth="2" />
      </g>

      {/* Rabbit - Animated */}
      <g style={{ transform: `translateX(${(time * 0.4 + 50) % 100 * 8}px)` }}>
        {/* Body */}
        <ellipse cx="800" cy="660" rx="12" ry="14" fill="#FFFACD" />
        {/* Head */}
        <circle cx="810" cy="645" r="10" fill="#FFFACD" />
        {/* Ears */}
        <ellipse cx="805" cy="625" rx="4" ry="12" fill="#FFFACD" />
        <ellipse cx="815" cy="625" rx="4" ry="12" fill="#FFFACD" />
        <ellipse cx="805" cy="630" rx="2" ry="8" fill="#FFB6C1" />
        <ellipse cx="815" cy="630" rx="2" ry="8" fill="#FFB6C1" />
        {/* Eyes */}
        <circle cx="808" cy="642" r="1.5" fill="#000" />
        <circle cx="812" cy="642" r="1.5" fill="#000" />
        {/* Nose */}
        <circle cx="810" cy="646" r="1" fill="#FFB6C1" />
        {/* Tail */}
        <circle cx="795" cy="665" r="6" fill="#FFFACD" />
      </g>

      {/* Decorative Bushes */}
      <g>
        <ellipse cx="320" cy="620" rx="30" ry="25" fill="#228B22" opacity="0.7" />
        <ellipse cx="850" cy="630" rx="35" ry="28" fill="#32CD32" opacity="0.7" />
      </g>

      {/* Water Reflection Effect - Optional Pond */}
      <g opacity="0.3">
        <ellipse cx="1100" cy="680" rx="60" ry="40" fill="#4169E1" />
        <path d="M 1040 680 Q 1070 690 1100 680 Q 1130 670 1160 680" stroke="#87CEEB" strokeWidth="2" fill="none" />
      </g>
    </svg>
  );
}
