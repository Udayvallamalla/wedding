import { Mail, Phone, Send } from 'lucide-react'
import { Section } from '../components/Section'

export function Contacts({ contacts }) {
  const contactCards = [
    ['Bride', contacts.brideContact],
    ['Groom', contacts.groomContact],
    [contacts.familyContactPerson, contacts.familyPhone],
  ]

  return (
    <Section id="contact" eyebrow="Contact details" title="Call Us Anytime">
      <div className="grid gap-4 md:grid-cols-3">
        {contactCards.map(([name, phone]) => (
          <article
            className="rounded-[1.5rem] border border-[#e7c9a5] bg-white/75 p-6 text-center shadow-xl dark:border-white/10 dark:bg-white/8"
            key={name}
          >
            <Phone className="mx-auto mb-4 text-[#8a1538] dark:text-[#f7c177]" />
            <h3 className="font-serif text-2xl">{name}</h3>
            <p className="mt-2">{phone}</p>
            <a
              className="mt-5 inline-flex items-center gap-2 rounded-full bg-[#1f7a4d] px-4 py-2 text-sm font-semibold text-white"
              href={`https://wa.me/${phone.replace(/\D/g, '')}`}
              target="_blank"
              rel="noreferrer"
            >
              <Send size={16} /> WhatsApp
            </a>
          </article>
        ))}
      </div>
      {contacts.email && (
        <a
          className="mx-auto mt-6 flex w-fit items-center gap-2 text-[#8a1538] dark:text-[#ffd8aa]"
          href={`mailto:${contacts.email}`}
        >
          <Mail size={18} /> {contacts.email}
        </a>
      )}
    </Section>
  )
}
