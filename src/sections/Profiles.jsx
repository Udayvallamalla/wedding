import { Section } from '../components/Section'

export function Profiles({ bride, groom }) {
  return (
    <Section id="couple" eyebrow="Bride & Groom" title="Two Families, One Forever">
      <div className="grid gap-6 md:grid-cols-2">
        {[bride, groom].map((person) => (
          <article
            className="overflow-hidden rounded-[2rem] border border-[#e7c9a5] bg-white/75 shadow-2xl shadow-[#7d2b39]/10 dark:border-white/10 dark:bg-white/8"
            key={person.name}
          >
            <img
              className="h-80 w-full object-cover"
              src={person.photo}
              alt={person.name}
            />
            <div className="p-6 text-center">
              <h3 className="font-serif text-4xl text-[#5e1230] dark:text-[#ffd8aa]">
                {person.name}
              </h3>
              <p className="mt-4 text-[#755f55] dark:text-[#ead7c7]">
                Daughter/Son of
              </p>
              <p className="mt-2 font-medium">{person.fatherName}</p>
              <p className="font-medium">{person.motherName}</p>
            </div>
          </article>
        ))}
      </div>
    </Section>
  )
}
