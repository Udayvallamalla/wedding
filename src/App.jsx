import { useEffect, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { weddingConfig } from './data/weddingConfig'
import { useCountdown } from './hooks/useCountdown'
import { Contacts } from './sections/Contacts'
import { Events } from './sections/Events'
import { Footer } from './sections/Footer'
import { Gallery } from './sections/Gallery'
import { Hero } from './sections/Hero'
import { Livestream } from './sections/Livestream'
import { Profiles } from './sections/Profiles'
import { SaveDate } from './sections/SaveDate'
import { Story } from './sections/Story'
import { Venue } from './sections/Venue'
import { FloatingDecor } from './components/FloatingDecor'

function App() {
  const [galleryIndex, setGalleryIndex] = useState(0)
  const [previewImage, setPreviewImage] = useState(null)
  const [copied, setCopied] = useState(false)
  const countdown = useCountdown(weddingConfig.weddingDate)

  const coupleNames = `${weddingConfig.brideName} & ${weddingConfig.groomName}`
  const shareText = `${coupleNames} invite you to celebrate their wedding on ${weddingConfig.weddingDay}, ${new Date(
    weddingConfig.weddingDate,
  ).toLocaleDateString('en-IN', {
    day: 'numeric',
    month: 'long',
    year: 'numeric',
  })}. ${weddingConfig.coupleNickname}`

  useEffect(() => {
    document.documentElement.classList.add('dark')
  }, [])

  useEffect(() => {
    const interval = setInterval(() => {
      setGalleryIndex((current) => (current + 1) % weddingConfig.gallery.length)
    }, 4500)

    return () => clearInterval(interval)
  }, [])

  const copyInvitation = async () => {
    await navigator.clipboard.writeText(`${shareText} ${window.location.href}`)
    setCopied(true)
    setTimeout(() => setCopied(false), 1800)
  }

  const whatsappShare = () => {
    const url = `https://wa.me/?text=${encodeURIComponent(
      `${shareText}\n${window.location.href}`,
    )}`
    window.open(url, '_blank', 'noopener,noreferrer')
  }

  return (
    <main className="min-h-screen overflow-hidden bg-[#fff9f3] text-[#2f2724] transition-colors duration-500 dark:bg-[#100c13] dark:text-[#fff7ec]">
      <FloatingDecor />
      <nav className="fixed inset-x-0 top-0 z-50 border-b border-white/15 bg-[#fff9f3]/82 px-4 py-3 backdrop-blur-2xl dark:bg-[#100c13]/78">
        <div className="mx-auto flex max-w-6xl items-center justify-between">
          <a
            href="#home"
            className="font-serif text-lg text-[#8a1538] dark:text-[#f6c9a0]"
          >
            {weddingConfig.coupleNickname}
          </a>
          <div className="flex items-center gap-2">
            <button
              className="rounded-full bg-[#8a1538] px-4 py-2 text-sm font-semibold text-white shadow-lg shadow-[#8a1538]/20"
              onClick={whatsappShare}
              type="button"
            >
              Share
            </button>
          </div>
        </div>
      </nav>

      <Hero
        config={weddingConfig}
        coupleNames={coupleNames}
        onCopy={copyInvitation}
        copied={copied}
        onShare={whatsappShare}
      />
      <SaveDate config={weddingConfig} countdown={countdown} />
      <Story config={weddingConfig} />
      <Profiles bride={weddingConfig.bride} groom={weddingConfig.groom} />
      <Gallery
        photos={weddingConfig.gallery}
        galleryIndex={galleryIndex}
        setGalleryIndex={setGalleryIndex}
        setPreviewImage={setPreviewImage}
      />
      <Events events={weddingConfig.events} />
      <Venue venue={weddingConfig.venue} />
      <Livestream livestream={weddingConfig.livestream} />
      <Contacts contacts={weddingConfig.contacts} />
      <Footer config={weddingConfig} coupleNames={coupleNames} />

      <AnimatePresence>
        {previewImage && (
          <motion.button
            className="fixed inset-0 z-[70] flex cursor-zoom-out items-center justify-center bg-black/90 p-4"
            onClick={() => setPreviewImage(null)}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            type="button"
          >
            <motion.img
              className="max-h-[88vh] w-full max-w-5xl rounded-3xl object-contain"
              src={previewImage}
              alt="Fullscreen gallery preview"
              initial={{ scale: 0.94 }}
              animate={{ scale: 1 }}
            />
          </motion.button>
        )}
      </AnimatePresence>
    </main>
  )
}

export default App
