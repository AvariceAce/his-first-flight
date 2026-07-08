import { motion } from 'framer-motion'
import FadingVideo from './FadingVideo'
import BlurText from './BlurText'
import { ArrowUpRight, Play, ClockIcon, GlobeIcon } from './icons'

const NAV_LINKS = ['Work', 'Studio', 'Services', 'Journal', 'Contact']
const TRUST_LOGOS = ['Aeon', 'Vela', 'Apex', 'Orbit', 'Zeno']

const fadeUpBlur = {
  initial: { filter: 'blur(10px)', opacity: 0, y: 20 },
  animate: { filter: 'blur(0px)', opacity: 1, y: 0 }
}

export default function Hero() {
  return (
    <section className="relative h-screen overflow-hidden bg-black">
      {/* Background video */}
      <FadingVideo
        src="https://d8j0ntlcm91z4.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/hf_20260619_191346_9d19d66e-86a4-47f7-8dc6-712c1788c3b2.mp4"
        className="absolute left-1/2 top-0 -translate-x-1/2 object-cover object-top z-0"
        style={{ width: '120%', height: '120%' }}
      />

      {/* Content */}
      <div className="relative z-10 flex flex-col h-full">
        {/* Navbar */}
        <nav className="fixed top-4 left-0 right-0 z-50 flex items-center justify-between px-8 lg:px-16">
          {/* Left logo */}
          <div className="liquid-glass h-12 w-12 rounded-full flex items-center justify-center">
            <span className="font-heading italic text-2xl">a</span>
          </div>

          {/* Center nav pill */}
          <div className="hidden md:flex liquid-glass rounded-full px-1.5 py-1.5 items-center gap-1">
            {NAV_LINKS.map((link) => (
              <a
                key={link}
                href="#"
                className="px-3 py-2 text-sm font-medium text-white/90 font-body hover:text-white transition-colors"
              >
                {link}
              </a>
            ))}
            <button className="ml-1 flex items-center gap-1.5 bg-white text-black rounded-full px-4 py-2 text-sm font-medium font-body hover:bg-white/90 transition-colors">
              Start a Project
              <ArrowUpRight width={14} height={14} />
            </button>
          </div>

          {/* Right spacer */}
          <div className="h-12 w-12" />
        </nav>

        {/* Main content */}
        <div className="flex-1 flex flex-col items-center justify-center pt-24 px-4 text-center">
          {/* Badge */}
          <motion.div
            initial={fadeUpBlur.initial}
            animate={fadeUpBlur.animate}
            transition={{ duration: 0.8, delay: 0.4, ease: 'easeOut' }}
            className="liquid-glass rounded-full flex items-center gap-2 pl-1.5 pr-4 py-1.5"
          >
            <span className="bg-white text-black text-[11px] font-semibold font-body rounded-full px-2.5 py-1">
              New
            </span>
            <span className="text-sm text-white/90 font-body">
              Booking Q3 2026 engagements — limited capacity
            </span>
          </motion.div>

          {/* Headline */}
          <div className="mt-6 max-w-3xl">
            <BlurText
              text="Crafted Digital Experiences Built to Outlast Trends"
              className="text-6xl md:text-7xl lg:text-[5.5rem] font-heading italic text-white leading-[0.8] tracking-[-4px]"
            />
          </div>

          {/* Subtext */}
          <motion.p
            initial={fadeUpBlur.initial}
            animate={fadeUpBlur.animate}
            transition={{ duration: 0.8, delay: 0.8, ease: 'easeOut' }}
            className="mt-4 text-sm md:text-base text-white max-w-2xl font-body font-light leading-tight"
          >
            We are a small studio of designers and engineers shaping brand-defining websites for
            ambitious companies. Precise typography, cinematic motion, and code you can be proud
            of.
          </motion.p>

          {/* CTA buttons */}
          <motion.div
            initial={fadeUpBlur.initial}
            animate={fadeUpBlur.animate}
            transition={{ duration: 0.8, delay: 1.1, ease: 'easeOut' }}
            className="mt-6 flex items-center gap-6"
          >
            <button className="liquid-glass-strong rounded-full px-5 py-2.5 flex items-center gap-2 text-sm font-medium font-body text-white hover:opacity-90 transition-opacity">
              Start a Project
              <ArrowUpRight width={16} height={16} />
            </button>
            <button className="flex items-center gap-2 text-sm font-medium font-body text-white/90 hover:text-white transition-colors">
              <Play width={16} height={16} />
              Watch Showreel
            </button>
          </motion.div>

          {/* Stats cards */}
          <motion.div
            initial={fadeUpBlur.initial}
            animate={fadeUpBlur.animate}
            transition={{ duration: 0.8, delay: 1.3, ease: 'easeOut' }}
            className="mt-8 flex gap-4"
          >
            <div className="liquid-glass p-5 w-[220px] rounded-[1.25rem] text-left">
              <ClockIcon width={22} height={22} className="text-white/80" />
              <div className="text-4xl font-heading italic tracking-[-1px] leading-none mt-4">
                6 Weeks
              </div>
              <p className="mt-2 text-xs text-white/70 font-body">
                Average End-to-End Launch Time
              </p>
            </div>
            <div className="liquid-glass p-5 w-[220px] rounded-[1.25rem] text-left">
              <GlobeIcon width={22} height={22} className="text-white/80" />
              <div className="text-4xl font-heading italic tracking-[-1px] leading-none mt-4">
                140+
              </div>
              <p className="mt-2 text-xs text-white/70 font-body">
                Brands Shipped Across Four Continents
              </p>
            </div>
          </motion.div>
        </div>

        {/* Bottom trust bar */}
        <motion.div
          initial={fadeUpBlur.initial}
          animate={fadeUpBlur.animate}
          transition={{ duration: 0.8, delay: 1.4, ease: 'easeOut' }}
          className="flex flex-col items-center gap-4 pb-8"
        >
          <div className="liquid-glass rounded-full px-4 py-2">
            <span className="text-xs text-white/80 font-body">
              Trusted by founders, operators, and creative directors worldwide
            </span>
          </div>
          <div className="flex flex-wrap justify-center gap-12 md:gap-16">
            {TRUST_LOGOS.map((logo) => (
              <span
                key={logo}
                className="font-heading italic text-2xl md:text-3xl tracking-tight text-white/80"
              >
                {logo}
              </span>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  )
}
