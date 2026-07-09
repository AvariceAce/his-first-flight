import { useState, useEffect, useRef } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import FadingVideo from './FadingVideo'
import { NestIcon, FeatherIcon, SeagullIcon } from './icons'

/* ------------------------------------------------------------------ */
/* Chapter data                                                        */
/* ------------------------------------------------------------------ */

const CHAPTERS = [
  {
    id: 'chapter-1',
    chapter: 'Chapter I',
    title: 'The Nest',
    icon: NestIcon,
    summary:
      'The young seagull is afraid to take his first flight, even though his brothers and sister have already learned to fly. Terrified by the vast sea below, he refuses to jump from the cliff. His parents first encourage him, then scold him and finally leave him alone to overcome his fear. Hungry, lonely, and ashamed, the young bird remains on the ledge, unable to gather the courage to fly.'
  },
  {
    id: 'chapter-2',
    chapter: 'Chapter II',
    title: 'Fear',
    icon: FeatherIcon,
    summary:
      'After nearly a whole day without food, the young seagull watches his family enjoying fish while his mother tempts him with a piece of food. Driven by hunger, he eagerly leaps toward the fish without thinking. For a brief moment he panics as he begins to fall, believing he is doomed. Suddenly, his wings spread naturally and the wind supports him, proving that he had the ability to fly all along.'
  },
  {
    id: 'chapter-3',
    chapter: 'Chapter III',
    title: 'First Flight',
    icon: SeagullIcon,
    summary:
      'Now filled with confidence, the young seagull soars through the air, gliding, diving, and circling joyfully beside his family. His fear disappears as he experiences the freedom of flying for the first time. He lands on the sea, where his family welcomes him with loud cries of joy and rewards him with pieces of fish. The young seagull successfully completes his first flight and learns that courage comes only by taking the first step.'
  }
]

const CINEMATIC_EASE: [number, number, number, number] = [0.25, 0.1, 0.25, 1]

/* ------------------------------------------------------------------ */
/* Component                                                           */
/* ------------------------------------------------------------------ */

export default function Capabilities() {
  const [selectedChapter, setSelectedChapter] = useState<number | null>(null)

  const handleSelect = (index: number) => setSelectedChapter(index)
  const handleClose = () => setSelectedChapter(null)
  const handlePrevious = () =>
    setSelectedChapter((prev) => (prev === 0 ? CHAPTERS.length - 1 : prev! - 1))
  const handleNext = () =>
    setSelectedChapter((prev) => (prev === CHAPTERS.length - 1 ? 0 : prev! + 1))

  const current = selectedChapter !== null ? CHAPTERS[selectedChapter] : null
  const CurrentIcon = current?.icon

  /* ——— Initial entrance animation on page load ——— */

  const [initialEntrance, setInitialEntrance] = useState(false)

  useEffect(() => {
    const raf = requestAnimationFrame(() => setInitialEntrance(true))
    return () => cancelAnimationFrame(raf)
  }, [])

  /* ——— Compute heading animate targets ——— */

  const chapterOpen = selectedChapter !== null

  const headingTarget = !initialEntrance
    ? { opacity: 0, y: 24 }
    : {
        opacity: chapterOpen ? 0.55 : 1,
        y: chapterOpen ? -6 : 0
      }

  const subtitleTarget = !initialEntrance
    ? { opacity: 0, y: 24 }
    : {
        opacity: chapterOpen ? 0.35 : 1,
        y: chapterOpen ? -4 : 0
      }

  /* ——— Offset for remaining cards sliding inward ——— */

  const getCardOffset = (index: number): number => {
    if (selectedChapter === null) return 0
    if (index < selectedChapter) return 36   // left card slides right
    if (index > selectedChapter) return -36  // right card slides left
    return 0
  }

  return (
    <section className="relative min-h-screen overflow-hidden bg-black">
      {/* ——— Floating island background ——— */}
      <FadingVideo
        src="https://d8j0ntlcm91z4.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/hf_20260622_093722_ccfc7ebf-182f-419f-8a62-2dc02db7dd9d.mp4"
        className="absolute inset-0 w-full h-full object-cover z-0"
      />

      {/* ——— Overlay content ——— */}
      <div className="relative z-10 min-h-screen flex flex-col px-8 md:px-16 lg:px-20 pt-24 pb-10">
        {/* ——— Heading ——— */}
        <div className="flex-1 flex flex-col items-center justify-center text-center">
          <div>
            <motion.h2
              animate={headingTarget}
              transition={{ duration: 0.45, ease: CINEMATIC_EASE }}
              className="font-heading italic text-4xl md:text-5xl lg:text-[4rem] text-white leading-[1.1] tracking-[-2px]"
            >
              The story unfolds in three chapters.
            </motion.h2>
            <motion.p
              animate={subtitleTarget}
              transition={{ duration: 0.45, delay: 0.08, ease: CINEMATIC_EASE }}
              className="mt-3 text-base text-white/60 font-body font-light tracking-wide"
            >
              Select a chapter to continue.
            </motion.p>
          </div>
        </div>

        {/* ——— Cards + Panel area ——— */}
        <div className="relative">
          {/* ——— Backdrop blur ——— */}
          <AnimatePresence>
            {selectedChapter !== null && (
              <motion.div
                key="backdrop-blur"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.4, ease: CINEMATIC_EASE }}
                className="absolute inset-0 z-10 pointer-events-none rounded-[1.25rem]"
                style={{
                  backdropFilter: 'blur(6px)',
                  WebkitBackdropFilter: 'blur(6px)',
                  background: 'rgba(0, 0, 0, 0.15)'
                }}
              />
            )}
          </AnimatePresence>

          {/* ——— Expanded chapter panel ——— */}
          <AnimatePresence>
            {selectedChapter !== null && current && CurrentIcon && (
              <motion.div
                key={`panel-${selectedChapter}`}
                layoutId={`chapter-${selectedChapter}`}
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0, scale: 0.88, height: 0 }}
                transition={{ duration: 0.45, ease: CINEMATIC_EASE }}
                className="relative z-30 w-full -mx-8 md:-mx-16 lg:-mx-20 px-8 md:px-16 lg:px-20 overflow-hidden"
              >
                <div className="liquid-glass rounded-[1.5rem] p-8 md:p-10 lg:p-12 overflow-hidden relative">
                  {/* ——— Accent illustration ——— */}
                  <div className="absolute top-6 right-6 md:top-8 md:right-8 opacity-15 pointer-events-none">
                    <CurrentIcon width={80} height={80} />
                  </div>

                  {/* ——— Chapter label ——— */}
                  <p className="text-xs md:text-sm text-white/40 font-body uppercase tracking-[0.2em]">
                    {current.chapter}
                  </p>

                  {/* ——— Title ——— */}
                  <h3 className="mt-2 font-heading italic text-4xl md:text-5xl lg:text-6xl text-white leading-[0.9] tracking-[-2px]">
                    {current.title}
                  </h3>

                  {/* ——— Story placeholder ——— */}
                  <div className="mt-6 max-w-3xl">
                    <p className="text-base md:text-lg text-white/80 font-body font-light leading-[1.8]">
                      {current.summary}
                    </p>
                  </div>

                  {/* ——— Progress indicator ——— */}
                  <div className="mt-8 flex items-center gap-3">
                    {CHAPTERS.map((_, i) => (
                      <div
                        key={i}
                        className={`h-[2px] rounded-full transition-all duration-500 ${
                          i === selectedChapter
                            ? 'w-10 bg-white/70'
                            : 'w-4 bg-white/20'
                        }`}
                      />
                    ))}
                    <span className="ml-auto text-xs text-white/40 font-body">
                      Chapter {selectedChapter + 1} of {CHAPTERS.length}
                    </span>
                  </div>

                  {/* ——— Navigation controls ——— */}
                  <div className="mt-8 flex items-center justify-between">
                    <button
                      onClick={handlePrevious}
                      className="flex items-center gap-2 px-3 py-2 text-sm text-white/60 hover:text-white transition-colors font-body"
                    >
                      <svg
                        viewBox="0 0 16 16"
                        width={14}
                        height={14}
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="1.5"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      >
                        <path d="M10 3L5 8l5 5" />
                      </svg>
                      Previous
                    </button>

                    <button
                      onClick={handleClose}
                      className="px-4 py-2 text-sm text-white/50 hover:text-white transition-colors font-body tracking-wider"
                    >
                      Close
                    </button>

                    <button
                      onClick={handleNext}
                      className="flex items-center gap-2 px-3 py-2 text-sm text-white/60 hover:text-white transition-colors font-body"
                    >
                      Next
                      <svg
                        viewBox="0 0 16 16"
                        width={14}
                        height={14}
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="1.5"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      >
                        <path d="M6 3l5 5-5 5" />
                      </svg>
                    </button>
                  </div>
                </div>
              </motion.div>
            )}
          </AnimatePresence>

          {/* ——— Chapter cards ——— */}
          <div className="flex flex-col md:flex-row justify-center items-stretch gap-6 relative z-30">
            <AnimatePresence mode="popLayout">
              {CHAPTERS.map((chapter, i) => {
                if (selectedChapter === i) return null

                const isOtherSelected = selectedChapter !== null
                const offset = getCardOffset(i)

                return (
                  <motion.div
                    key={`card-${i}`}
                    layoutId={`chapter-${i}`}
                    layout
                    initial={{ opacity: 0, scale: 0.95 }}
                    animate={{
                      opacity: isOtherSelected ? 0.4 : 1,
                      scale: isOtherSelected ? 0.92 : 1,
                      x: isOtherSelected ? offset : 0
                    }}
                    exit={{ opacity: 0, scale: 1.15, y: -40 }}
                    transition={{ duration: 0.45, ease: CINEMATIC_EASE }}
                    onClick={() => handleSelect(i)}
                    className="liquid-glass rounded-[1.25rem] p-5 min-h-[180px] flex flex-col cursor-pointer select-none flex-1 max-w-[340px] w-full hover:opacity-90 transition-opacity"
                  >
                    {/* ——— Icon container ——— */}
                    <div className="liquid-glass h-11 w-11 rounded-[0.75rem] flex items-center justify-center">
                      <chapter.icon width={22} height={22} />
                    </div>

                    {/* ——— Spacer ——— */}
                    <div className="flex-1" />

                    {/* ——— Label + Title ——— */}
                    <div>
                      <p className="text-[11px] text-white/50 font-body uppercase tracking-[0.15em] mb-1">
                        {chapter.chapter}
                      </p>
                      <h3 className="font-heading italic text-2xl md:text-3xl text-white tracking-[-1px] leading-none">
                        {chapter.title}
                      </h3>
                    </div>
                  </motion.div>
                )
              })}
            </AnimatePresence>
          </div>
        </div>
      </div>
    </section>
  )
}
