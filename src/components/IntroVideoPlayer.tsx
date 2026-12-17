import { useRef, useState } from 'react';
import { Play, Volume2 } from 'lucide-react';
import { PROFILE } from '../data/portfolio';
import { trackEvent } from '../utils/analytics';

interface VideoChapter {
  time: number;
  label: string;
}

const DURATION = 60;

const CHAPTERS: VideoChapter[] = [
  { time: 0, label: '01. Meet Jyotika' },
  { time: 10.0, label: '02. Work & BI' },
  { time: 25.3, label: '03. AI Projects' },
  { time: 38.5, label: '04. Out of Office' },
  { time: 52.5, label: '05. Resumes & Contact' },
];

export default function IntroVideoPlayer() {
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const [isPlaying, setIsPlaying] = useState(false);
  const [hasInteracted, setHasInteracted] = useState(false);
  const [currentTime, setCurrentTime] = useState(0);

  const hasStartedRef = useRef(false);
  const hasCompletedRef = useRef(false);
  const lastTrackedChapterRef = useRef(0);
  const chapterSourceRef = useRef<'playback' | 'chapter_button' | 'scrub'>('playback');

  const getChapterIndex = (time: number) =>
    CHAPTERS.reduce((acc, chapter, idx) => (time >= chapter.time ? idx : acc), 0);

  const activeChapterIndex = getChapterIndex(currentTime);

  const markVideoStarted = (chapterLabel: string) => {
    if (!hasStartedRef.current) {
      hasStartedRef.current = true;
      trackEvent('intro_video_start', {
        chapter_label: chapterLabel,
      });
    }
  };

  const trackChapterIfChanged = (
    nextIdx: number,
    method: 'playback' | 'chapter_button' | 'scrub'
  ) => {
    if (nextIdx === lastTrackedChapterRef.current) return;
    lastTrackedChapterRef.current = nextIdx;
    trackEvent('intro_video_chapter_change', {
      chapter_index: nextIdx + 1,
      chapter_label: CHAPTERS[nextIdx].label,
      change_method: method,
    });
  };

  const handlePlay = () => {
    setIsPlaying(true);
    setHasInteracted(true);
    const idx = getChapterIndex(videoRef.current?.currentTime ?? 0);
    markVideoStarted(CHAPTERS[idx].label);
  };

  const handlePause = () => {
    setIsPlaying(false);
  };

  const handleTimeUpdate = () => {
    const t = videoRef.current?.currentTime ?? 0;
    setCurrentTime(t);
    const nextIdx = getChapterIndex(t);
    if (nextIdx !== lastTrackedChapterRef.current && chapterSourceRef.current === 'playback') {
      trackChapterIfChanged(nextIdx, 'playback');
    }
  };

  const handleSeeking = () => {
    if (chapterSourceRef.current !== 'chapter_button') {
      chapterSourceRef.current = 'scrub';
    }
  };

  const handleSeeked = () => {
    const t = videoRef.current?.currentTime ?? 0;
    setCurrentTime(t);
    const nextIdx = getChapterIndex(t);
    const method = chapterSourceRef.current;
    chapterSourceRef.current = 'playback';
    if (hasStartedRef.current) {
      trackChapterIfChanged(nextIdx, method);
    } else {
      lastTrackedChapterRef.current = nextIdx;
    }
  };

  const handleEnded = () => {
    setIsPlaying(false);
    setCurrentTime(DURATION);
    if (!hasCompletedRef.current) {
      hasCompletedRef.current = true;
      trackEvent('intro_video_complete', {
        duration_seconds: DURATION,
      });
    }
  };

  const handleStartFromOverlay = () => {
    const video = videoRef.current;
    if (!video) return;
    setHasInteracted(true);
    video.play().catch(() => {});
  };

  const handleJumpChapter = (chap: VideoChapter, idx: number) => {
    const video = videoRef.current;
    if (!video) return;
    setHasInteracted(true);
    chapterSourceRef.current = 'chapter_button';
    markVideoStarted(chap.label);
    trackChapterIfChanged(idx, 'chapter_button');
    video.currentTime = chap.time;
    setCurrentTime(chap.time);
    video.play().catch(() => {});
  };

  return (
    <div className="overflow-hidden rounded-3xl bg-[#15151B]">
      {/* Real narrated MP4 stage */}
      <div className="relative aspect-video w-full overflow-hidden bg-[#09090B]">
        <video
          ref={videoRef}
          src={PROFILE.introVideo}
          controls
          playsInline
          preload="metadata"
          onPlay={handlePlay}
          onPause={handlePause}
          onTimeUpdate={handleTimeUpdate}
          onSeeking={handleSeeking}
          onSeeked={handleSeeked}
          onEnded={handleEnded}
          aria-label="Jyotika Sawlani 60-second portfolio introduction video with voiceover and subtitles"
          className="h-full w-full object-contain bg-[#09090B]"
        />

        {/* Subtle initial play trigger overlay prior to first interaction */}
        {!hasInteracted && !isPlaying && (
          <button
            type="button"
            onClick={handleStartFromOverlay}
            aria-label="Play 60-second portfolio video with voiceover"
            className="group absolute inset-x-0 top-0 bottom-14 flex cursor-pointer items-center justify-center bg-black/25 transition-colors hover:bg-black/15"
          >
            <div className="flex flex-col items-center gap-3">
              <div className="flex h-16 w-16 items-center justify-center rounded-full bg-[#e03f0d] text-white shadow-xl transition-transform duration-200 group-hover:scale-110 sm:h-18 sm:w-18">
                <Play className="ml-1 h-7 w-7 fill-current" />
              </div>
              <span className="inline-flex items-center gap-1.5 rounded-xl bg-[#14141A]/90 px-3.5 py-1.5 text-xs font-medium text-[#F4F4F5] backdrop-blur-sm">
                <Volume2 className="h-3.5 w-3.5 text-[#e03f0d]" />
                <span>Play with voiceover &amp; subtitles</span>
              </span>
            </div>
          </button>
        )}
      </div>

      {/* Interactive chapter jump navigation */}
      <div className="flex flex-wrap items-center justify-between gap-3 bg-[#15151B] px-5 py-4 sm:px-7">
        <span className="text-xs font-medium text-[#A1A1AA]">
          Jump to section
        </span>

        <div className="flex flex-wrap items-center gap-1.5 rounded-xl bg-[#0D0D11] p-1">
          {CHAPTERS.map((chap, idx) => {
            const active = idx === activeChapterIndex;
            return (
              <button
                key={chap.label}
                type="button"
                onClick={() => handleJumpChapter(chap, idx)}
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
      </div>
    </div>
  );
}
