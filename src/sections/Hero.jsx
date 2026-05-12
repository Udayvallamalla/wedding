import { motion } from 'framer-motion'
import { Copy, Share2 } from 'lucide-react'

export function Hero({ config, coupleNames, onCopy, copied, onShare }) {
  return (
    <section
      className="relative flex min-h-screen items-end overflow-hidden px-4 pb-10 pt-28"
      id="home"
    >
      <img
        className="absolute inset-0 h-full w-full object-cover"
        src={config.heroPhoto}
        alt={`${coupleNames} pre-wedding portrait`}
      />
      <div className="absolute inset-0 bg-gradient-to-t from-[#10070c] via-[#10070c]/50 to-[#fff2df]/20" />
      <div className="absolute inset-x-4 top-24 mx-auto max-w-6xl rounded-full border border-white/25 bg-white/10 px-4 py-2 text-center text-sm text-white backdrop-blur-md">
        {config.weddingDay} &bull; {config.weddingTime} &bull;{' '}
        {config.coupleNickname}
      </div>
      <motion.div
        className="relative z-10 mx-auto w-full max-w-6xl text-center text-white"
        initial={{ opacity: 0, y: 34 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1 }}
      >
        <p className="mb-4 font-serif text-2xl italic text-[#f8d8a9]">
          With love and blessings
        </p>
        <h1 className="font-serif text-6xl leading-[0.95] sm:text-8xl lg:text-9xl">
          {coupleNames}
        </h1>
        <p className="mx-auto mt-6 max-w-2xl text-lg leading-8 text-white/88">
          {config.weddingQuote}
        </p>
        <div className="mt-8 flex flex-wrap justify-center gap-3">
          <button
            className="inline-flex items-center gap-2 rounded-full bg-[#f2c078] px-5 py-3 font-semibold text-[#34130f] shadow-2xl shadow-black/30"
            onClick={onShare}
            type="button"
          >
            <Share2 size={18} /> WhatsApp Invite
          </button>
          <button
            className="inline-flex items-center gap-2 rounded-full border border-white/40 bg-white/10 px-5 py-3 font-semibold backdrop-blur-md"
            onClick={onCopy}
            type="button"
          >
            <Copy size={18} /> {copied ? 'Copied' : 'Copy Link'}
          </button>
        </div>
      </motion.div>
    </section>
  )
}
