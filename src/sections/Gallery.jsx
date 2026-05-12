import { AnimatePresence, motion } from 'framer-motion'
import { ChevronLeft, ChevronRight } from 'lucide-react'
import { Section } from '../components/Section'

export function Gallery({
  photos,
  galleryIndex,
  setGalleryIndex,
  setPreviewImage,
}) {
  const active = photos[galleryIndex]
  const move = (direction) =>
    setGalleryIndex((galleryIndex + direction + photos.length) % photos.length)

  return (
    <Section
      id="gallery"
      eyebrow="Pre-wedding gallery"
      title="Frames Filled With Love"
    >
      <div className="relative overflow-hidden rounded-[2rem] border border-[#e7c9a5] bg-white/70 p-3 shadow-2xl dark:border-white/10 dark:bg-white/8">
        <button
          className="group block w-full"
          onClick={() => setPreviewImage(active)}
          type="button"
        >
          <AnimatePresence mode="wait">
            <motion.img
              key={active}
              className="h-[420px] w-full rounded-[1.5rem] object-cover sm:h-[560px]"
              src={active}
              alt="Pre-wedding gallery"
              initial={{ opacity: 0, scale: 1.04 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.55 }}
            />
          </AnimatePresence>
        </button>
        <button
          className="absolute left-5 top-1/2 grid h-11 w-11 -translate-y-1/2 place-items-center rounded-full bg-white/85 shadow-lg"
          onClick={() => move(-1)}
          type="button"
          aria-label="Previous photo"
        >
          <ChevronLeft />
        </button>
        <button
          className="absolute right-5 top-1/2 grid h-11 w-11 -translate-y-1/2 place-items-center rounded-full bg-white/85 shadow-lg"
          onClick={() => move(1)}
          type="button"
          aria-label="Next photo"
        >
          <ChevronRight />
        </button>
      </div>
      <div className="mt-4 grid grid-cols-4 gap-3">
        {photos.map((photo, index) => (
          <button
            className={`overflow-hidden rounded-2xl border-2 ${index === galleryIndex ? 'border-[#8a1538]' : 'border-transparent'}`}
            key={photo}
            onClick={() => setGalleryIndex(index)}
            type="button"
          >
            <img className="h-20 w-full object-cover sm:h-28" src={photo} alt="" />
          </button>
        ))}
      </div>
    </Section>
  )
}
