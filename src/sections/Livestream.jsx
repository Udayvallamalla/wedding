import { Play } from 'lucide-react'
import { Section } from '../components/Section'

export function Livestream({ livestream }) {
  return (
    <Section id="live" eyebrow="Live streaming" title="Join The Ceremony Online">
      <div className="overflow-hidden rounded-[2rem] border border-[#e7c9a5] bg-[#1b1420] p-3 shadow-2xl dark:border-white/10">
        <iframe
          className="aspect-video w-full rounded-[1.5rem]"
          src={livestream.embedUrl}
          title="Wedding livestream"
          allow="accelerometer; autoplay; encrypted-media; picture-in-picture"
          allowFullScreen
        />
        <a
          className="mx-auto mt-5 flex w-fit items-center gap-2 rounded-full bg-[#f2c078] px-5 py-3 font-semibold text-[#34130f]"
          href={livestream.link}
          target="_blank"
          rel="noreferrer"
        >
          <Play size={18} /> Watch Live
        </a>
      </div>
    </Section>
  )
}
