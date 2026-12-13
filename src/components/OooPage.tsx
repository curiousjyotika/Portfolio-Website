import { useCallback, useEffect, useState } from 'react';
import { ChevronLeft, ChevronRight, X } from 'lucide-react';
import { GalleryItem, OOO_GALLERY } from '../data/portfolio';
import EditorialImage from './EditorialImage';

export default function OooPage() {
  const [selectedIndex, setSelectedIndex] = useState<number | null>(null);
  const selectedItem: GalleryItem | null =
    selectedIndex !== null ? OOO_GALLERY[selectedIndex] : null;

  const closeLightbox = useCallback(() => setSelectedIndex(null), []);

  const showPrev = useCallback(() => {
    setSelectedIndex((prev) =>
      prev === null ? null : prev === 0 ? OOO_GALLERY.length - 1 : prev - 1
    );
  }, []);

  const showNext = useCallback(() => {
    setSelectedIndex((prev) =>
      prev === null ? null : prev === OOO_GALLERY.length - 1 ? 0 : prev + 1
    );
  }, []);

  useEffect(() => {
    if (selectedIndex === null) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') closeLightbox();
      if (e.key === 'ArrowLeft') showPrev();
      if (e.key === 'ArrowRight') showNext();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [selectedIndex, closeLightbox, showPrev, showNext]);

  return (
    <div className="space-y-12 pb-20">
      {/* Tagline + playful solid accent blocks */}
      <section className="relative overflow-hidden rounded-3xl bg-[#14141A] p-7 sm:p-10">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -top-10 right-16 h-36 w-36 rounded-full bg-[#e03f0d]"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -bottom-8 right-6 hidden h-24 w-24 rounded-3xl bg-[#f283a2] sm:block"
        />

        <div className="relative flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <div className="max-w-2xl space-y-3">
            <p className="text-xs font-semibold text-[#e03f0d]">Out Of Office</p>
            <h1 className="text-3xl font-bold leading-tight tracking-tight text-[#F4F4F5] sm:text-5xl">
              Books, darts, stray cats, bad guitar, good coffee, and new stamps.
            </h1>
          </div>
          <p className="max-w-md text-[15px] leading-relaxed text-[#D4D4D8]">
            Everything I get up to once the laptop closes—click any frame for a closer look.
          </p>
        </div>
      </section>

      {/* Playful 2-block habit highlight */}
      <section className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        <div className="flex items-center justify-between rounded-3xl bg-[#e03f0d] p-6 text-white">
          <div>
            <p className="text-xs font-semibold text-white/80">Annual Reading Goal</p>
            <p className="mt-1 text-xl font-bold">12 Books Every Year</p>
          </div>
          <div className="h-12 w-12 rounded-2xl bg-white/20" aria-hidden="true" />
        </div>
        <div className="flex items-center justify-between gap-4 rounded-3xl bg-[#F4F4F5] p-6 text-[#09090B]">
          <div>
            <p className="text-xs font-semibold text-[#52525B]">Passport So Far</p>
            <p className="mt-1 text-xl font-bold">Indonesia · Thailand · Sri Lanka · Vietnam</p>
          </div>
          <div className="grid shrink-0 grid-cols-2 gap-1.5" aria-hidden="true">
            <span className="h-5 w-5 rounded-full bg-[#e03f0d]" />
            <span className="h-5 w-5 rounded-full bg-[#2fc457]" />
            <span className="h-5 w-5 rounded-full bg-[#7dbadb]" />
            <span className="h-5 w-5 rounded-full bg-[#f283a2]" />
          </div>
        </div>
      </section>

      {/* Many images — each with a caption */}
      <section
        aria-label="Out of office photo gallery"
        className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3"
      >
        {OOO_GALLERY.map((item, idx) => {
          const isWide = idx === 0 || idx === 6;
          return (
            <figure
              key={item.id}
              className={`group flex flex-col overflow-hidden rounded-3xl bg-[#14141A] transition-transform duration-200 hover:-translate-y-1 ${
                isWide ? 'md:col-span-2 lg:col-span-2' : ''
              }`}
            >
              <button
                type="button"
                onClick={() => setSelectedIndex(idx)}
                className="relative block aspect-[16/10] w-full overflow-hidden bg-[#101014] text-left cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#e03f0d]"
              >
                <EditorialImage
                  src={item.image}
                  alt={item.imageAlt}
                  title={item.title}
                  className="h-full w-full object-cover transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.04]"
                />
              </button>

              <figcaption className="flex flex-1 flex-col justify-between space-y-3 p-6">
                <div className="space-y-2">
                  <div className="flex items-center gap-2 text-xs text-[#A1A1AA]">
                    <span className="font-semibold text-[#e03f0d]">{item.category}</span>
                    <span aria-hidden="true">·</span>
                    <span className="font-mono tabular-nums">{item.year}</span>
                  </div>
                  <h2 className="text-lg font-bold tracking-tight text-[#F4F4F5]">
                    {item.title}
                  </h2>
                  <p className="text-sm leading-relaxed text-[#D4D4D8]">{item.caption}</p>
                </div>
              </figcaption>
            </figure>
          );
        })}
      </section>

      {/* Fullscreen Lightbox Modal */}
      {selectedItem && selectedIndex !== null && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={selectedItem.title}
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/90 p-4 backdrop-blur-sm sm:p-8"
        >
          <div className="relative flex w-full max-w-4xl flex-col overflow-hidden rounded-3xl bg-[#14141A]">
            <div className="flex items-center justify-between px-6 py-4">
              <div className="flex items-center gap-2 text-xs text-[#A1A1AA]">
                <span className="font-semibold text-[#e03f0d]">{selectedItem.category}</span>
                <span aria-hidden="true">·</span>
                <span className="font-mono tabular-nums">{selectedItem.year}</span>
              </div>
              <button
                type="button"
                onClick={closeLightbox}
                aria-label="Close gallery viewer"
                className="inline-flex h-9 w-9 items-center justify-center rounded-xl bg-[#22222B] text-[#F4F4F5] transition-colors hover:bg-[#e03f0d] hover:text-white cursor-pointer"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <div className="relative aspect-[16/10] w-full bg-[#101014]">
              <EditorialImage
                src={selectedItem.image}
                alt={selectedItem.imageAlt}
                title={selectedItem.title}
                className="h-full w-full object-contain"
              />
            </div>

            <div className="flex flex-col justify-between gap-4 p-6 sm:flex-row sm:items-center">
              <div className="space-y-1">
                <h3 className="text-lg font-bold text-[#F4F4F5]">{selectedItem.title}</h3>
                <p className="text-sm text-[#D4D4D8]">{selectedItem.caption}</p>
              </div>
              <div className="flex items-center gap-2 shrink-0">
                <button
                  type="button"
                  onClick={showPrev}
                  aria-label="Previous image"
                  className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-[#22222B] text-[#F4F4F5] hover:bg-[#e03f0d] cursor-pointer"
                >
                  <ChevronLeft className="h-4 w-4" />
                </button>
                <button
                  type="button"
                  onClick={showNext}
                  aria-label="Next image"
                  className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-[#22222B] text-[#F4F4F5] hover:bg-[#e03f0d] cursor-pointer"
                >
                  <ChevronRight className="h-4 w-4" />
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
