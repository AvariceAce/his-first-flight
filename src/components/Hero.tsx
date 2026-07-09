import { useState, useEffect } from 'react'
import { motion } from 'framer-motion'
import FadingVideo from './FadingVideo'
import BlurText from './BlurText'
import Sunlight from './Sunlight'

const fadeUpBlur = {
  initial: { filter: 'blur(10px)', opacity: 0, y: 20 },
  animate: { filter: 'blur(0px)', opacity: 1, y: 0 }
}

export default function Hero() {
  const [started, setStarted] = useState(false)

  /* ——— 300ms initial pause before the scene begins ——— */
  useEffect(() => {
    const timer = setTimeout(() => setStarted(true), 300)
    return () => clearTimeout(timer)
  }, [])

  return (
    <section className="relative h-screen overflow-hidden bg-black">
      {/* Background video */}
      <FadingVideo
        src="https://d8j0ntlcm91z4.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/hf_20260619_191346_9d19d66e-86a4-47f7-8dc6-712c1788c3b2.mp4"
        className="absolute left-1/2 top-0 -translate-x-1/2 object-cover object-top z-0"
        style={{ width: '120%', height: '120%' }}
      />

      {/* Cinematic sunlight entering from upper-right */}
      <Sunlight />

      {/* Content */}
      <div className="relative z-10 flex flex-col h-full">
        {/* Credits — top right */}
        <motion.div
          initial={fadeUpBlur.initial}
          animate={started ? fadeUpBlur.animate : fadeUpBlur.initial}
          transition={{ duration: 0.8, delay: 1.0, ease: 'easeOut' }}
          className="fixed top-5 right-6 md:right-10 lg:right-14 z-50 text-right"
        >
          <p className="text-[14px] md:text-[16px] text-white/45 font-heading italic tracking-[0.02em] leading-[1.7]">
            A Digital Interpretation by<br />
            <span className="text-white/70">Ronak I. Anjani</span>
            <span className="text-white/40"> · 10<sup>th</sup> B</span>
          </p>
        </motion.div>          {/* Main content */}
        <div className="flex-1 flex flex-col items-center justify-start pt-28 sm:pt-32 lg:pt-36 px-4 text-center">
          {/* Headline */}
          {started && (
            <div className="max-w-4xl">
              <BlurText
                text="His First Flight"
                className="text-7xl md:text-8xl lg:text-[7rem] font-heading italic text-white leading-[0.8] tracking-[-4px]"
              />
            </div>
          )}

          {/* Subtitle */}
          <motion.p
            initial={fadeUpBlur.initial}
            animate={started ? fadeUpBlur.animate : fadeUpBlur.initial}
            transition={{ duration: 0.8, delay: 0.4, ease: 'easeOut' }}
            className="mt-5 text-base md:text-lg text-white/85 max-w-lg font-body font-light leading-[1.75] tracking-[0.01em]"
          >
            A timeless story by Liam O'Flaherty about a young seagull who fears
            flying, and the journey through fear, courage, and self-discovery.
          </motion.p>

          {/* Author card */}
          <motion.div
            initial={fadeUpBlur.initial}
            animate={started ? fadeUpBlur.animate : fadeUpBlur.initial}
            transition={{ duration: 0.8, delay: 0.7, ease: 'easeOut' }}
            className="mt-8 w-full max-w-md"
          >
            <div className="liquid-glass rounded-[1.25rem] p-6 text-center">
              <p className="text-[10px] tracking-[0.25em] text-white/50 font-body uppercase mb-2">
                Author
              </p>
              <div className="text-3xl md:text-4xl font-heading italic text-white tracking-[-1px] leading-none">
                Liam O'Flaherty
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
