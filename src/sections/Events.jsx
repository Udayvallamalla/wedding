import { Sparkles } from 'lucide-react'
import { Section } from '../components/Section'

export function Events({ events }) {
  return (
    <Section id="events" eyebrow="Wedding events" title="A Celebration In Chapters">
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {events.map((event) => (
          <article
            className="rounded-[1.5rem] border border-[#e7c9a5] bg-white/75 p-6 shadow-xl shadow-[#7d2b39]/8 dark:border-white/10 dark:bg-white/8"
            key={event.name}
          >
            <Sparkles className="mb-4 text-[#b98a4a]" />
            <h3 className="font-serif text-3xl text-[#5e1230] dark:text-[#ffd8aa]">
              {event.name}
            </h3>
            <p className="mt-4 font-semibold">
              {event.date} &bull; {event.time}
            </p>
            <p className="mt-2 text-[#755f55] dark:text-[#ead7c7]">
              {event.venue}
            </p>
            {event.dressCode && (
              <p className="mt-4 rounded-full bg-[#f4dfc5] px-4 py-2 text-sm text-[#5e1230] dark:bg-white/10 dark:text-[#ffd8aa]">
                {event.dressCode}
              </p>
            )}
          </article>
        ))}
      </div>
    </Section>
  )
}
