import { Heart } from 'lucide-react'

export function Footer({ config, coupleNames }) {
  return (
    <footer className="px-4 pb-10 text-center">
      <div className="mx-auto max-w-5xl rounded-[2rem] bg-[#5e1230] px-6 py-12 text-white shadow-2xl shadow-[#5e1230]/20">
        <Heart className="mx-auto mb-5 fill-[#f2c078] text-[#f2c078]" />
        <p className="mx-auto max-w-2xl font-serif text-3xl leading-10">
          {config.specialMessage}
        </p>
        <p className="mt-6 text-[#f2c078]">
          {coupleNames} &bull; {config.coupleNickname}
        </p>
        <div className="mt-5 flex justify-center gap-5">
          {config.socialLinks.map((link) => (
            <a
              className="text-sm text-white/80 hover:text-white"
              href={link.url}
              key={link.label}
              target="_blank"
              rel="noreferrer"
            >
              {link.label}
            </a>
          ))}
        </div>
      </div>
    </footer>
  )
}
