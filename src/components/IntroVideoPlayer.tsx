import { useEffect, useRef, useState } from 'react';
import { Maximize2, Minimize2, Pause, Play, RotateCcw, Subtitles } from 'lucide-react';
import { trackEvent } from '../utils/analytics';

interface VideoChapter {
  time: number;
  label: string;
  kicker: string;
  headline: string;
  caption: string;
}

const DURATION = 60;

const CHAPTERS: VideoChapter[] = [
  {
    time: 0,
    label: '01. Hey there',
    kicker: 'Ahmedabad · CSPO Certified',
    headline: 'Hi, I’m Jyotika Sawlani.',
    caption:
      'Senior Business Analyst, Product Owner, and occasional dartboard optimist turning messy SaaS problems into crisp workflows.',
  },
  {
    time: 15,
    label: '02. The Arc',
    kicker: '5+ Years · Dev to Product',
    headline: 'Started in code, grew into strategy.',
    caption:
      'From Computer Engineering (9.5 CGPA) and Software Development to leading analytics & product delivery.',
  },
  {
    time: 30,
    label: '03. AI Magic',
    kicker: 'Cursor AI · MCP · RAG · MSSQL',
    headline: '55% faster reporting with AI workflows.',
    caption:
      'Hooked plain-English business specs up to internal MCPs so production SSRS .rdl reports build themselves faster.',
  },
  {
    time: 45,
    label: '04. Off Clock',
    kicker: '12 Books/Yr · Darts · Design',
    headline: 'Sharp systems, playful edge.',
    caption:
      'I care about accessible products, calm teams, and leaving a little personality in everything we ship.',
  },
];

function formatSeconds(sec: number): string {
  const s = Math.max(0, Math.floor(sec));
  const mins = Math.floor(s / 60);
  const rem = s % 60;
  return `${String(mins).padStart(2, '0')}:${String(rem).padStart(2, '0')}`;
}

export default function IntroVideoPlayer() {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const [isPlaying, setIsPlaying] = useState(false);
  const [currentTime, setCurrentTime] = useState(0);
  const [showCaptions, setShowCaptions] = useState(true);
  const [isExpanded, setIsExpanded] = useState(false);
  const hasStartedRef = useRef(false);
  const hasCompletedRef = useRef(false);
  const lastTrackedChapterRef = useRef(0);
  const chapterSourceRef = useRef<'playback' | 'chapter_button' | 'scrub'>('playback');

  const activeChapterIndex = CHAPTERS.reduce((acc, chapter, idx) => {
    return currentTime >= chapter.time ? idx : acc;
  }, 0);
  const activeChapter = CHAPTERS[activeChapterIndex];

  const markVideoStarted = (chapterLabel: string) => {
    if (!hasStartedRef.current) {
      hasStartedRef.current = true;
      trackEvent('intro_video_start', {
        chapter_label: chapterLabel,
      });
    }
  };

  useEffect(() => {
    if (activeChapterIndex === lastTrackedChapterRef.current) return;

    if (!isPlaying && chapterSourceRef.current === 'playback') {
      lastTrackedChapterRef.current = activeChapterIndex;
      return;
    }

    const changeMethod = chapterSourceRef.current;
    chapterSourceRef.current = 'playback';
    lastTrackedChapterRef.current = activeChapterIndex;

    trackEvent('intro_video_chapter_change', {
      chapter_index: activeChapterIndex + 1,
      chapter_label: CHAPTERS[activeChapterIndex].label,
      change_method: changeMethod,
    });
  }, [activeChapterIndex, isPlaying]);

  useEffect(() => {
    if (currentTime >= DURATION && !hasCompletedRef.current) {
      hasCompletedRef.current = true;
      trackEvent('intro_video_complete', {
        duration_seconds: DURATION,
      });
    }
  }, [currentTime]);

  useEffect(() => {
    if (!isPlaying) return;
    let last = performance.now();
    let frameId = 0;

    const tick = (now: number) => {
      const delta = (now - last) / 1000;
      last = now;
      setCurrentTime((prev) => {
        const next = prev + delta;
        if (next >= DURATION) {
          setIsPlaying(false);
          return DURATION;
        }
        return next;
      });
      frameId = requestAnimationFrame(tick);
    };

    frameId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frameId);
  }, [isPlaying]);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const w = canvas.width;
    const h = canvas.height;
    const t = currentTime;

    // Deep obsidian stage
    ctx.fillStyle = '#0D0D11';
    ctx.fillRect(0, 0, w, h);

    // Playful orbiting solid geometric shapes
    // 1. Solid dark rounded square
    ctx.save();
    ctx.translate(w * 0.78, h * 0.48);
    ctx.rotate(t * 0.18);
    ctx.fillStyle = '#1B1B24';
    ctx.beginPath();
    ctx.roundRect(-170, -170, 340, 340, 48);
    ctx.fill();
    ctx.restore();

    // 2. Solid #e03f0d bouncy circle
    const bounceY = Math.sin(t * 1.8) * 28;
    ctx.fillStyle = '#e03f0d';
    ctx.beginPath();
    ctx.arc(w * 0.8, h * 0.36 + bounceY, 105, 0, Math.PI * 2);
    ctx.fill();

    // 3. Solid sky-blue half-arch
    const driftX = Math.cos(t * 1.1) * 24;
    ctx.fillStyle = '#7dbadb';
    ctx.beginPath();
    ctx.arc(w * 0.67 + driftX, h * 0.68, 72, Math.PI, 0);
    ctx.fill();

    // 4. Solid floating mini shapes on top-left & mid-right
    ctx.fillStyle = '#2fc457';
    ctx.beginPath();
    ctx.arc(w * 0.14, h * 0.25 + Math.cos(t * 1.4) * 14, 34, 0, Math.PI * 2);
    ctx.fill();

    ctx.fillStyle = '#f283a2';
    ctx.beginPath();
    ctx.arc(w * 0.18, h * 0.32 + Math.sin(t * 1.6) * 10, 16, 0, Math.PI * 2);
    ctx.fill();
  }, [currentTime]);

  const togglePlay = () => {
    if (currentTime >= DURATION) {
      chapterSourceRef.current = 'playback';
      markVideoStarted(CHAPTERS[0].label);
      setCurrentTime(0);
      setIsPlaying(true);
      return;
    }
    if (!isPlaying) {
      markVideoStarted(activeChapter.label);
    }
    setIsPlaying((prev) => !prev);
  };

  const handleScrub = (value: number) => {
    chapterSourceRef.current = 'scrub';
    setCurrentTime(value);
  };

  return (
    <div
      className={`overflow-hidden rounded-3xl bg-[#15151B] transition-all duration-300 ${
        isExpanded ? 'fixed inset-4 z-50 flex flex-col justify-between bg-[#09090B] p-4 sm:inset-8' : ''
      }`}
    >
      {/* Video stage */}
      <div
        className={`relative w-full overflow-hidden bg-[#0D0D11] ${
          isExpanded ? 'flex-1 rounded-2xl' : 'aspect-video'
        }`}
      >
        <canvas
          ref={canvasRef}
          width={1280}
          height={720}
          className="h-full w-full object-cover"
        />

        {/* Contrast scrim for crisp readability */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent"
        />

        {/* Editorial kinetic overlay content */}
        <div
          onClick={togglePlay}
          role="button"
          tabIndex={0}
          onKeyDown={(e) => {
            if (e.key === ' ' || e.key === 'Enter') {
              e.preventDefault();
              togglePlay();
            }
          }}
          aria-label={isPlaying ? 'Pause introduction video' : 'Play introduction video'}
          className="absolute inset-0 flex cursor-pointer flex-col justify-between p-6 sm:p-10"
        >
          <div className="flex items-center justify-between text-xs text-[#D4D4D8]">
            <span>{activeChapter.kicker}</span>
            <span className="rounded-lg bg-[#1A1A22] px-2.5 py-1 font-mono tabular-nums text-[#F4F4F5]">
              {formatSeconds(currentTime)} / {formatSeconds(DURATION)}
            </span>
          </div>

          <div className="max-w-xl space-y-3">
            <p className="text-sm font-semibold text-[#e03f0d] sm:text-base">
              {activeChapter.label}
            </p>
            <h3 className="text-2xl font-bold tracking-tight text-[#F4F4F5] sm:text-4xl">
              {activeChapter.headline}
            </h3>
            {showCaptions && (
              <p className="max-w-lg text-sm leading-relaxed text-[#E4E4E7] sm:text-base">
                {activeChapter.caption}
              </p>
            )}
          </div>

          {/* Center play badge when paused */}
          {!isPlaying && (
            <div className="pointer-events-none absolute inset-0 flex items-center justify-center">
              <div className="flex h-18 w-18 items-center justify-center rounded-full bg-[#e03f0d] text-white shadow-xl transition-transform duration-200 hover:scale-110">
                <Play className="ml-1 h-7 w-7 fill-current" />
              </div>
            </div>
          )}

          <div className="text-xs text-[#A1A1AA]">
            {isPlaying ? 'Playing intro reel' : 'Tap anywhere on the stage to play'}
          </div>
        </div>
      </div>

      {/* Controls & chapter markers */}
      <div className="bg-[#15151B] px-5 py-4 sm:px-7">
        <div className="mb-3.5 flex items-center gap-3">
          <input
            type="range"
            min={0}
            max={DURATION}
            step={0.25}
            value={currentTime}
            onChange={(e) => handleScrub(Number(e.target.value))}
            aria-label="Seek video timeline"
            className="h-2 w-full cursor-pointer accent-[#e03f0d]"
          />
        </div>

        <div className="flex flex-wrap items-center justify-between gap-4">
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={togglePlay}
              aria-label={isPlaying ? 'Pause' : 'Play'}
              className="inline-flex h-10 items-center gap-2 rounded-xl bg-[#e03f0d] px-4 text-xs font-semibold text-white transition-all hover:bg-[#ff4e17] active:scale-95 cursor-pointer whitespace-nowrap shrink-0"
            >
              {isPlaying ? <Pause className="h-3.5 w-3.5" /> : <Play className="h-3.5 w-3.5" />}
              <span>{isPlaying ? 'Pause' : currentTime >= DURATION ? 'Replay' : 'Play Reel'}</span>
            </button>

            <button
              type="button"
              onClick={() => {
                chapterSourceRef.current = 'playback';
                setCurrentTime(0);
                setIsPlaying(false);
              }}
              aria-label="Restart video"
              className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-[#202029] text-[#D4D4D8] transition-colors hover:bg-[#2B2B36] hover:text-white cursor-pointer"
            >
              <RotateCcw className="h-4 w-4" />
            </button>
          </div>

          {/* Interactive chapter jump tabs */}
          <div className="hidden lg:flex items-center gap-1 rounded-xl bg-[#0D0D11] p-1">
            {CHAPTERS.map((chap, idx) => {
              const active = idx === activeChapterIndex;
              return (
                <button
                  key={chap.label}
                  type="button"
                  onClick={() => {
                    if (idx !== activeChapterIndex) {
                      chapterSourceRef.current = 'chapter_button';
                    }
                    markVideoStarted(chap.label);
                    setCurrentTime(chap.time);
                    setIsPlaying(true);
                  }}
                  className={`rounded-lg px-3 py-1.5 text-xs font-medium transition-colors cursor-pointer whitespace-nowrap shrink-0 ${
                    active
                      ? 'bg-[#e03f0d] text-white'
                      : 'text-[#A1A1AA] hover:text-[#F4F4F5]'
                  }`}
                >
                  {chap.label}
                </button>
              );
            })}
          </div>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => setShowCaptions((prev) => !prev)}
              aria-label={showCaptions ? 'Hide captions' : 'Show captions'}
              className={`inline-flex h-10 items-center gap-1.5 rounded-xl px-3.5 text-xs font-medium transition-colors cursor-pointer whitespace-nowrap shrink-0 ${
                showCaptions
                  ? 'bg-[#F4F4F5] text-[#09090B]'
                  : 'bg-[#202029] text-[#A1A1AA] hover:text-[#F4F4F5]'
              }`}
            >
              <Subtitles className="h-3.5 w-3.5" />
              <span>Captions</span>
            </button>

            <button
              type="button"
              onClick={() => setIsExpanded((prev) => !prev)}
              aria-label={isExpanded ? 'Exit theatre view' : 'Expand theatre view'}
              className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-[#202029] text-[#D4D4D8] transition-colors hover:bg-[#2B2B36] hover:text-white cursor-pointer"
            >
              {isExpanded ? <Minimize2 className="h-4 w-4" /> : <Maximize2 className="h-4 w-4" />}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
