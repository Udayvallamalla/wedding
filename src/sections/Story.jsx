import { motion } from 'framer-motion'
import { Section } from '../components/Section'
import { fadeUp } from '../utils/animations'

export function Story({ config }) {
  return (
    <Section id="story" eyebrow="Our story" title="Written In Little Moments">
      <div className="mx-auto max-w-3xl">
        {config.story.map((item, index) => (
          <motion.div
            className="relative border-l border-[#cba36e] pb-10 pl-8 last:pb-0"
            key={item.title}
            variants={fadeUp}
          >
            <span className="absolute -left-3 top-0 grid h-6 w-6 place-items-center rounded-full bg-[#8a1538] text-white">
              {index + 1}
            </span>
            <h3 className="font-serif text-2xl text-[#5e1230] dark:text-[#ffd8aa]">
              {item.title}
            </h3>
            <p className="mt-3 leading-8 text-[#6e5a52] dark:text-[#ead7c7]">
              {item.text}
            </p>
          </motion.div>
        ))}
        <p className="mt-8 rounded-[2rem] bg-[#8a1538] p-7 text-center font-serif text-2xl leading-9 text-white">
          {config.coupleMessage}
        </p>
      </div>
    </Section>
  )
}
