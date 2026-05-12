import { CalendarDays } from 'lucide-react'
import { Section } from '../components/Section'

export function SaveDate({ config, countdown }) {
  return (
    <Section id="date" eyebrow="Save the date" title="The Celebration Begins">
      <div className="mx-auto grid max-w-5xl items-stretch gap-4 lg:grid-cols-[1fr_1.25fr]">
        <div className="flex min-h-56 flex-col justify-center rounded-[2rem] border border-[#e6c9a8] bg-white/70 p-6 shadow-2xl shadow-[#7d2b39]/10 sm:p-8 dark:border-white/10 dark:bg-white/8">
          <CalendarDays
            className="mb-5 text-[#8a1538] dark:text-[#f7c177]"
            size={32}
          />
          <p className="font-serif text-4xl leading-tight text-[#5e1230] sm:text-5xl dark:text-[#ffd8aa]">
            {new Date(config.weddingDate).toLocaleDateString('en-IN', {
              day: '2-digit',
              month: 'long',
              year: 'numeric',
            })}
          </p>
          <p className="mt-4 text-base text-[#755f55] sm:text-lg dark:text-[#ead7c7]">
            {config.weddingDay}, {config.weddingTime}
          </p>
        </div>
        <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
          {Object.entries(countdown).map(([label, value]) => (
            <div
              className="flex min-h-40 flex-col items-center justify-center rounded-[1.5rem] border border-[#8f3154] bg-[#721338] p-4 text-center text-white shadow-xl sm:min-h-56 dark:border-white/10"
              key={label}
            >
              <p className="font-serif text-4xl leading-none sm:text-5xl">
                {String(value).padStart(2, '0')}
              </p>
              <p className="mt-4 text-[0.68rem] font-semibold uppercase tracking-[0.24em] text-[#f2c078] sm:text-xs">
                {label}
              </p>
            </div>
          ))}
        </div>
      </div>
    </Section>
  )
}
