/*
 * Diary Page - Cuốn nhật ký cute 50 trang
 * Design: Realistic page flip animation with magic forest background
 * Features: Editable pages, server-synced save, realistic page flip
 */

import { useState, useEffect, useCallback, useRef } from 'react';
import { ChevronLeft, ChevronRight, BookOpen, Save, Home as HomeIcon, RefreshCw } from 'lucide-react';
import { useLocation } from 'wouter';
import PixelHeart from '@/components/PixelHeart';
import PixelMagicForest from '@/components/PixelMagicForest';

const TOTAL_PAGES = 50;
const STORAGE_KEY = 'pixel-diary-pages';

interface DiaryPage {
  id: number;
  content: string;
  lastEdited?: string;
}

function getDefaultPages(): DiaryPage[] {
  return Array.from({ length: TOTAL_PAGES }, (_, i) => ({
    id: i + 1,
    content: i === 0
      ? '💕 '
      : '',
    lastEdited: undefined,
  }));
}

export default function Diary() {
  const [, navigate] = useLocation();
  const [pages, setPages] = useState<DiaryPage[]>(getDefaultPages);
  const [currentSpread, setCurrentSpread] = useState(0);
  const [isFlipping, setIsFlipping] = useState(false);
  const [flipDirection, setFlipDirection] = useState<'next' | 'prev'>('next');
  const [flipProgress, setFlipProgress] = useState(0);
  const [saved, setSaved] = useState(false);
  const flipAnimRef = useRef<number | null>(null);

  const [isSaving, setIsSaving] = useState(false);
  const [loadingDiary, setLoadingDiary] = useState(true);
  // Track whether data has been loaded from server successfully
  // This prevents auto-save from overwriting server data with empty defaults
  const [dataLoaded, setDataLoaded] = useState(false);
  const [syncError, setSyncError] = useState(false);

  // Load from server API (fallback to localStorage)
  useEffect(() => {
    const loadFromServer = async () => {
      try {
        const res = await fetch('/api/diary');
        if (res.ok) {
          const data = await res.json();
          if (data.success && Array.isArray(data.pages) && data.pages.length === TOTAL_PAGES) {
            setPages(data.pages);
            // Also update localStorage cache with server data
            localStorage.setItem(STORAGE_KEY, JSON.stringify(data.pages));
            setDataLoaded(true);
            setLoadingDiary(false);
            return;
          }
          // Server responded but no data yet - this is a fresh diary
          if (data.success && data.pages === null) {
            // Check localStorage for any existing data
            try {
              const stored = localStorage.getItem(STORAGE_KEY);
              if (stored) {
                const parsed = JSON.parse(stored);
                if (Array.isArray(parsed) && parsed.length === TOTAL_PAGES) {
                  setPages(parsed);
                  setDataLoaded(true);
                  setLoadingDiary(false);
                  return;
                }
              }
            } catch { /* ignore */ }
            // No data anywhere - use defaults
            setDataLoaded(true);
            setLoadingDiary(false);
            return;
          }
        }
      } catch { /* server unavailable, fallback */ }

      // Fallback to localStorage
      try {
        const stored = localStorage.getItem(STORAGE_KEY);
        if (stored) {
          const parsed = JSON.parse(stored);
          if (Array.isArray(parsed) && parsed.length === TOTAL_PAGES) {
            setPages(parsed);
            setDataLoaded(true);
            setLoadingDiary(false);
            return;
          }
        }
      } catch { /* ignore */ }

      // No data from server or localStorage - use defaults
      setDataLoaded(true);
      setLoadingDiary(false);
    };
    loadFromServer();
  }, []);

  // Auto-save to both localStorage and server on page change
  // Only runs after data has been successfully loaded (prevents overwriting with empty defaults)
  useEffect(() => {
    if (loadingDiary || !dataLoaded) return;
    const timeout = setTimeout(() => {
      // Save to localStorage as cache
      localStorage.setItem(STORAGE_KEY, JSON.stringify(pages));
      // Save to server for cross-device sync
      fetch('/api/diary', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ pages }),
      })
        .then((res) => {
          if (res.ok) {
            setSyncError(false);
          } else {
            setSyncError(true);
          }
        })
        .catch(() => {
          setSyncError(true);
        });
    }, 1500);
    return () => clearTimeout(timeout);
  }, [pages, loadingDiary, dataLoaded]);

  const savePages = useCallback(async () => {
    setIsSaving(true);
    try {
      // Save to localStorage
      localStorage.setItem(STORAGE_KEY, JSON.stringify(pages));
      // Save to server
      const res = await fetch('/api/diary', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ pages }),
      });
      if (res.ok) {
        setSaved(true);
        setSyncError(false);
        setTimeout(() => setSaved(false), 2000);
      } else {
        setSyncError(true);
        // Still mark as saved since localStorage worked
        setSaved(true);
        setTimeout(() => setSaved(false), 2000);
      }
    } catch {
      setSyncError(true);
      // Still mark as saved if localStorage worked
      setSaved(true);
      setTimeout(() => setSaved(false), 2000);
    } finally {
      setIsSaving(false);
    }
  }, [pages]);

  // Manual reload from server
  const reloadFromServer = useCallback(async () => {
    setLoadingDiary(true);
    try {
      const res = await fetch('/api/diary');
      if (res.ok) {
        const data = await res.json();
        if (data.success && Array.isArray(data.pages) && data.pages.length === TOTAL_PAGES) {
          setPages(data.pages);
          localStorage.setItem(STORAGE_KEY, JSON.stringify(data.pages));
          setSyncError(false);
        }
      }
    } catch {
      setSyncError(true);
    } finally {
      setLoadingDiary(false);
    }
  }, []);

  const totalSpreads = Math.ceil(TOTAL_PAGES / 2);

  // Realistic page flip animation using requestAnimationFrame
  const animateFlip = useCallback((direction: 'next' | 'prev') => {
    if (isFlipping) return;
    if (direction === 'next' && currentSpread >= totalSpreads) return;
    if (direction === 'prev' && currentSpread <= 0) return;

    setIsFlipping(true);
    setFlipDirection(direction);
    setFlipProgress(0);

    const startTime = performance.now();
    const duration = 600; // ms

    const animate = (currentTime: number) => {
      const elapsed = currentTime - startTime;
      const progress = Math.min(elapsed / duration, 1);
      // Ease-in-out cubic for realistic feel
      const eased = progress < 0.5
        ? 4 * progress * progress * progress
        : 1 - Math.pow(-2 * progress + 2, 3) / 2;

      setFlipProgress(eased);

      if (progress < 1) {
        flipAnimRef.current = requestAnimationFrame(animate);
      } else {
        setCurrentSpread(prev => direction === 'next' ? prev + 1 : prev - 1);
        setIsFlipping(false);
        setFlipProgress(0);
      }
    };

    flipAnimRef.current = requestAnimationFrame(animate);
  }, [isFlipping, currentSpread, totalSpreads]);

  useEffect(() => {
    return () => {
      if (flipAnimRef.current) cancelAnimationFrame(flipAnimRef.current);
    };
  }, []);

  const updatePage = (pageIndex: number, content: string) => {
    setPages(prev => {
      const updated = [...prev];
      updated[pageIndex] = {
        ...updated[pageIndex],
        content,
        lastEdited: new Date().toLocaleString('vi-VN'),
      };
      return updated;
    });
  };

  const leftPageIndex = currentSpread === 0 ? -1 : (currentSpread - 1) * 2;
  const rightPageIndex = currentSpread === 0 ? -1 : (currentSpread - 1) * 2 + 1;

  // Calculate flip angle
  const flipAngle = flipDirection === 'next'
    ? flipProgress * 180
    : flipProgress * 180;

  // Page content renderer
  const renderPage = (pageIndex: number, side: 'left' | 'right') => {
    if (pageIndex < 0 || pageIndex >= TOTAL_PAGES) return null;
    const page = pages[pageIndex];

    return (
      <div className="relative w-full h-full flex flex-col p-4 md:p-6">
        {/* Ruled lines */}
        <div className="absolute inset-0 pointer-events-none overflow-hidden" style={{ zIndex: 0 }}>
          {Array.from({ length: 22 }).map((_, i) => (
            <div
              key={`line-${side}-${i}`}
              className="absolute"
              style={{
                top: `${44 + i * 22}px`,
                left: '20px',
                right: '20px',
                height: '1px',
                background: 'rgba(100, 149, 237, 0.2)',
              }}
            />
          ))}
          {/* Red margin line for left page */}
          {side === 'left' && (
            <div
              className="absolute"
              style={{
                top: 0,
                bottom: 0,
                left: '48px',
                width: '1px',
                background: 'rgba(255, 100, 100, 0.25)',
              }}
            />
          )}
        </div>

        {/* Page number */}
        <div
          className={`text-xs text-amber-700/60 mb-1 pixel-font ${side === 'right' ? 'text-right' : ''}`}
          style={{ fontSize: '0.45rem', position: 'relative', zIndex: 1 }}
        >
          Trang {pageIndex + 1}
        </div>

        {/* Last edited */}
        {page?.lastEdited && (
          <div className={`text-xs text-amber-600/40 mb-1 ${side === 'right' ? 'text-right' : ''}`}
            style={{ position: 'relative', zIndex: 1 }}
          >
            ✏️ {page.lastEdited}
          </div>
        )}

        {/* Editable Content */}
        <textarea
          value={page?.content || ''}
          onChange={(e) => updatePage(pageIndex, e.target.value)}
          placeholder={side === 'left' ? 'Viết gì đó vào đây... ✨' : 'Viết gì đó vào đây... 💕'}
          className="flex-1 w-full bg-transparent text-amber-900 text-sm leading-relaxed resize-none outline-none relative z-10"
          style={{
            fontFamily: "'Poppins', sans-serif",
            lineHeight: '22px',
            caretColor: '#FF1493',
          }}
        />
      </div>
    );
  };

  return (
    <div className="min-h-screen relative overflow-hidden">
      {/* Magic Forest Background - same as Home */}
      <PixelMagicForest />

      {/* Content overlay */}
      <div className="relative z-20 min-h-screen flex flex-col">

        {/* Header */}
        <div className="flex items-center justify-between px-4 py-3">
          <button
            onClick={() => navigate('/')}
            className="flex items-center gap-2 px-4 py-2 rounded-lg text-sm text-pink-300 transition-all hover:scale-105"
            style={{
              background: 'rgba(10, 14, 39, 0.85)',
              backdropFilter: 'blur(10px)',
              border: '2px solid #FF1493',
              boxShadow: '0 0 10px rgba(255, 20, 147, 0.3)',
            }}
          >
            <HomeIcon size={16} />
            <span className="pixel-font" style={{ fontSize: '0.5rem' }}>TRANG CHỦ</span>
          </button>

          <div className="flex items-center gap-2">
            <BookOpen size={20} className="text-pink-400" style={{ filter: 'drop-shadow(0 0 5px #FF1493)' }} />
            <span className="pixel-font text-pink-400" style={{ fontSize: '0.6rem', textShadow: '0 0 8px #FF1493' }}>
              NHẬT KÝ 
            </span>
            {syncError && (
              <span className="text-xs text-yellow-400" title="Chưa đồng bộ được với server">⚠️</span>
            )}
          </div>

          <div className="flex items-center gap-2">
            {/* Reload from server button */}
            <button
              onClick={reloadFromServer}
              disabled={loadingDiary}
              className="flex items-center gap-1 px-3 py-2 rounded-lg text-sm transition-all hover:scale-105 disabled:opacity-50"
              title="Tải lại từ server"
              style={{
                background: 'rgba(10, 14, 39, 0.85)',
                backdropFilter: 'blur(10px)',
                border: '2px solid #9D00FF',
                boxShadow: '0 0 10px rgba(157, 0, 255, 0.3)',
                color: '#9D00FF',
              }}
            >
              <RefreshCw size={14} className={loadingDiary ? 'animate-spin' : ''} />
            </button>

            <button
              onClick={savePages}
              className="flex items-center gap-2 px-4 py-2 rounded-lg text-sm transition-all hover:scale-105"
              style={{
                background: saved ? 'rgba(0, 255, 0, 0.2)' : 'rgba(10, 14, 39, 0.85)',
                backdropFilter: 'blur(10px)',
                border: `2px solid ${saved ? '#00FF00' : '#00FFFF'}`,
                boxShadow: `0 0 10px ${saved ? 'rgba(0,255,0,0.3)' : 'rgba(0,255,255,0.3)'}`,
                color: saved ? '#00FF00' : '#00FFFF',
              }}
            >
              <Save size={16} />
              <span className="pixel-font" style={{ fontSize: '0.5rem' }}>
                {isSaving ? 'ĐANG LƯU...' : saved ? 'ĐÃ LƯU!' : 'LƯU'}
              </span>
            </button>
          </div>
        </div>

        {/* Book Container */}
        <div className="flex-1 flex flex-col items-center justify-center px-4 py-4">
          <div
            className="relative w-full max-w-4xl mx-auto"
          >
            {/* Book shadow */}
            <div
              className="absolute -bottom-6 left-1/2 -translate-x-1/2 w-[85%] h-10 rounded-full"
              style={{
                background: 'radial-gradient(ellipse, rgba(0,0,0,0.4) 0%, transparent 70%)',
                filter: 'blur(10px)',
              }}
            />

            {/* Book body */}
            <div
              className="relative rounded-lg overflow-visible"
              style={{
                background: 'linear-gradient(135deg, #5C3317 0%, #8B4513 20%, #6B3410 80%, #4A2508 100%)',
                border: '5px solid #3E1F09',
                boxShadow: '0 8px 32px rgba(0,0,0,0.5), inset 0 2px 4px rgba(255,255,255,0.1), 0 0 20px rgba(139,69,19,0.3)',
                minHeight: '520px',
                transformStyle: 'preserve-3d',
              }}
            >
              {/* Book spine decorations */}
              <div className="absolute left-1/2 top-2 bottom-2 w-[3px] -translate-x-1/2"
                style={{
                  background: 'linear-gradient(to bottom, #3E1F09, #654321, #3E1F09)',
                  boxShadow: '-3px 0 6px rgba(0,0,0,0.3), 3px 0 6px rgba(0,0,0,0.3)',
                  zIndex: 10,
                }}
              />

              {/* Cover Page */}
              {currentSpread === 0 && !isFlipping ? (
                <div className="flex items-center justify-center p-8" style={{ minHeight: '520px' }}>
                  <div className="text-center">
                    <div className="flex justify-center mb-4">
                      <PixelHeart size="lg" animated />
                    </div>
                    <h2
                      className="pixel-font text-pink-400 mb-4"
                      style={{
                        fontSize: 'clamp(1rem, 3vw, 1.8rem)',
                        textShadow: '0 0 10px #FF1493, 0 0 20px #9D00FF',
                      }}
                    >
                      NHẬT KÝ 
                    </h2>
                    <p className="text-pink-200 text-sm mb-6"></p>
                    <div className="flex justify-center mb-6 gap-1">
                      <PixelHeart size="sm" animated />
                      <PixelHeart size="md" animated />
                      <PixelHeart size="sm" animated />
                    </div>
                    <p className="text-amber-200/60 text-xs">{TOTAL_PAGES} trang</p>
                    <p className="text-amber-200/40 text-xs mt-2">Nhấn → để mở sách</p>
                  </div>
                </div>
              ) : (
                /* Page spread with flip effect */
                <div className="relative" style={{ minHeight: '520px', transformStyle: 'preserve-3d' }}>
                  {/* Static left page (current) */}
                  <div
                    className="absolute top-0 left-0 w-1/2 h-full"
                    style={{
                      background: 'linear-gradient(to right, #F5E6C8, #FFF8E7, #FAEBD7)',
                      borderRight: '1px solid #D2B48C',
                      minHeight: '520px',
                    }}
                  >
                    {leftPageIndex >= 0 && renderPage(leftPageIndex, 'left')}
                  </div>

                  {/* Static right page (current) */}
                  <div
                    className="absolute top-0 right-0 w-1/2 h-full"
                    style={{
                      background: 'linear-gradient(to left, #F5E6C8, #FFF8E7, #FAEBD7)',
                      minHeight: '520px',
                    }}
                  >
                    {rightPageIndex >= 0 && rightPageIndex < TOTAL_PAGES && renderPage(rightPageIndex, 'right')}
                  </div>

                  {/* Flipping page overlay */}
                  {isFlipping && (
                    <>
                      {flipDirection === 'next' ? (
                        /* Next: right page lifts and flips to left */
                        <div
                          className="absolute top-0 w-1/2 h-full"
                          style={{
                            right: flipAngle <= 90 ? 0 : undefined,
                            left: flipAngle > 90 ? '0' : undefined,
                            transformOrigin: flipAngle <= 90 ? 'left center' : 'right center',
                            transform: flipAngle <= 90
                              ? `rotateY(-${flipAngle}deg)`
                              : `rotateY(${180 - flipAngle}deg)`,
                            background: flipAngle <= 90
                              ? 'linear-gradient(to left, #F0DFC0, #FFF8E7, #FAEBD7)'
                              : 'linear-gradient(to right, #F0DFC0, #FFF8E7, #FAEBD7)',
                            boxShadow: flipAngle <= 90
                              ? `-4px 0 15px rgba(0,0,0,${0.1 + flipProgress * 0.2})`
                              : `4px 0 15px rgba(0,0,0,${0.3 - flipProgress * 0.2})`,
                            zIndex: 20,
                            backfaceVisibility: 'hidden',
                            minHeight: '520px',
                          }}
                        >
                          <div className="w-full h-full" style={{
                            background: flipAngle <= 90
                              ? `linear-gradient(to left, rgba(0,0,0,${flipProgress * 0.08}), transparent 40%)`
                              : `linear-gradient(to right, rgba(0,0,0,${(1 - flipProgress) * 0.08}), transparent 40%)`,
                          }} />
                        </div>
                      ) : (
                        /* Prev: left page lifts and flips to right */
                        <div
                          className="absolute top-0 w-1/2 h-full"
                          style={{
                            left: flipAngle <= 90 ? 0 : undefined,
                            right: flipAngle > 90 ? '0' : undefined,
                            transformOrigin: flipAngle <= 90 ? 'right center' : 'left center',
                            transform: flipAngle <= 90
                              ? `rotateY(${flipAngle}deg)`
                              : `rotateY(-${180 - flipAngle}deg)`,
                            background: flipAngle <= 90
                              ? 'linear-gradient(to right, #F0DFC0, #FFF8E7, #FAEBD7)'
                              : 'linear-gradient(to left, #F0DFC0, #FFF8E7, #FAEBD7)',
                            boxShadow: flipAngle <= 90
                              ? `4px 0 15px rgba(0,0,0,${0.1 + flipProgress * 0.2})`
                              : `-4px 0 15px rgba(0,0,0,${0.3 - flipProgress * 0.2})`,
                            zIndex: 20,
                            backfaceVisibility: 'hidden',
                            minHeight: '520px',
                          }}
                        >
                          <div className="w-full h-full" style={{
                            background: flipAngle <= 90
                              ? `linear-gradient(to right, rgba(0,0,0,${flipProgress * 0.08}), transparent 40%)`
                              : `linear-gradient(to left, rgba(0,0,0,${(1 - flipProgress) * 0.08}), transparent 40%)`,
                          }} />
                        </div>
                      )}

                      {/* Shadow on the book spine during flip */}
                      <div
                        className="absolute top-0 left-1/2 -translate-x-1/2 w-8 h-full pointer-events-none"
                        style={{
                          background: `linear-gradient(to right, 
                            rgba(0,0,0,${0.15 * Math.sin(flipProgress * Math.PI)}) 0%, 
                            transparent 40%, 
                            transparent 60%, 
                            rgba(0,0,0,${0.15 * Math.sin(flipProgress * Math.PI)}) 100%)`,
                          zIndex: 25,
                        }}
                      />
                    </>
                  )}

                  {/* Page curl shadow effect (subtle) */}
                  {!isFlipping && (
                    <>
                      <div
                        className="absolute top-0 left-1/2 w-4 h-full pointer-events-none"
                        style={{
                          background: 'linear-gradient(to right, rgba(0,0,0,0.08), transparent)',
                          zIndex: 8,
                        }}
                      />
                      <div
                        className="absolute top-0 right-1/2 w-4 h-full pointer-events-none"
                        style={{
                          background: 'linear-gradient(to left, rgba(0,0,0,0.08), transparent)',
                          zIndex: 8,
                        }}
                      />
                    </>
                  )}
                </div>
              )}

              {/* Book edge pages (visible thickness) */}
              <div
                className="absolute -right-[3px] top-3 bottom-3 w-[6px] rounded-r-sm"
                style={{
                  background: 'repeating-linear-gradient(to bottom, #FFF8E7 0px, #FFF8E7 1px, #E8D5B0 1px, #E8D5B0 2px)',
                  boxShadow: '2px 0 4px rgba(0,0,0,0.2)',
                }}
              />
            </div>
          </div>

          {/* Navigation Controls */}
          <div className="flex items-center justify-center gap-4 mt-6">
            <button
              onClick={() => animateFlip('prev')}
              disabled={currentSpread <= 0 || isFlipping}
              className="flex items-center gap-1 px-5 py-3 rounded-lg transition-all duration-200 hover:scale-110 active:scale-95 disabled:opacity-30 disabled:hover:scale-100"
              style={{
                background: 'rgba(10, 14, 39, 0.85)',
                backdropFilter: 'blur(10px)',
                border: '2px solid #FF1493',
                boxShadow: '0 0 10px rgba(255, 20, 147, 0.3)',
                color: '#FF1493',
              }}
            >
              <ChevronLeft size={18} />
              <span className="pixel-font" style={{ fontSize: '0.5rem' }}>TRƯỚC</span>
            </button>

            <div
              className="px-5 py-2 rounded-lg text-center"
              style={{
                background: 'rgba(10, 14, 39, 0.85)',
                backdropFilter: 'blur(10px)',
                border: '2px solid #9D00FF',
                boxShadow: '0 0 10px rgba(157, 0, 255, 0.3)',
              }}
            >
              <span className="pixel-font text-purple-400" style={{ fontSize: '0.5rem' }}>
                {currentSpread === 0
                  ? 'BÌA'
                  : `${leftPageIndex + 1}-${Math.min(rightPageIndex + 1, TOTAL_PAGES)} / ${TOTAL_PAGES}`
                }
              </span>
            </div>

            <button
              onClick={() => animateFlip('next')}
              disabled={currentSpread >= totalSpreads || isFlipping}
              className="flex items-center gap-1 px-5 py-3 rounded-lg transition-all duration-200 hover:scale-110 active:scale-95 disabled:opacity-30 disabled:hover:scale-100"
              style={{
                background: 'rgba(10, 14, 39, 0.85)',
                backdropFilter: 'blur(10px)',
                border: '2px solid #FF1493',
                boxShadow: '0 0 10px rgba(255, 20, 147, 0.3)',
                color: '#FF1493',
              }}
            >
              <span className="pixel-font" style={{ fontSize: '0.5rem' }}>SAU</span>
              <ChevronRight size={18} />
            </button>
          </div>

          {/* Quick page jump */}
          <div className="flex items-center justify-center gap-2 mt-3">
            <span className="text-xs text-gray-400">Đi đến trang:</span>
            <select
              value={currentSpread}
              onChange={(e) => {
                const val = parseInt(e.target.value);
                setCurrentSpread(val);
              }}
              className="px-2 py-1 rounded text-xs"
              style={{
                background: 'rgba(10, 14, 39, 0.85)',
                border: '1px solid rgba(255, 20, 147, 0.3)',
                color: '#FF1493',
                outline: 'none',
              }}
            >
              <option value={0}>Bìa</option>
              {Array.from({ length: totalSpreads }).map((_, i) => (
                <option key={i + 1} value={i + 1}>
                  {i * 2 + 1}-{Math.min(i * 2 + 2, TOTAL_PAGES)}
                </option>
              ))}
            </select>
          </div>
        </div>
      </div>

      {/* Extra CSS */}
      <style>{`
        textarea::placeholder {
          color: #C4A882;
          font-style: italic;
        }
        select option {
          background: #0A0E27;
          color: #FF1493;
        }
      `}</style>
    </div>
  );
}
