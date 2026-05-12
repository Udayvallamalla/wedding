import { MapPin } from 'lucide-react'
import { Section } from '../components/Section'

export function Venue({ venue }) {
  return (
    <Section id="venue" eyebrow="Main venue" title={venue.name}>
      <div className="grid overflow-hidden rounded-[2rem] border border-[#e7c9a5] bg-white/75 shadow-2xl dark:border-white/10 dark:bg-white/8 md:grid-cols-2">
        <img
          className="h-full min-h-80 w-full object-cover"
          src={venue.image}
          alt={venue.name}
        />
        <div className="p-8">
          <MapPin
            className="mb-5 text-[#8a1538] dark:text-[#f7c177]"
            size={34}
          />
          <p className="text-lg leading-8 text-[#755f55] dark:text-[#ead7c7]">
            {venue.address}
          </p>
          <a
            className="mt-7 inline-flex items-center gap-2 rounded-full bg-[#8a1538] px-5 py-3 font-semibold text-white"
            href={venue.mapsLink}
            target="_blank"
            rel="noreferrer"
          >
            <MapPin size={18} /> Open in Maps
          </a>
        </div>
      </div>
    </Section>
  )
}
