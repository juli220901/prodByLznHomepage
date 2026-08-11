import { useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { Plus } from 'lucide-react'
import { Section } from './ui/Section'
import { faqs } from '../data/site'

export function Faq() {
  const [open, setOpen] = useState<number | null>(0)

  return (
    <Section
      id="faq"
      eyebrow="FAQ"
      title={
        <>
          Häufige Fragen, <span className="text-ink-500">kurz beantwortet.</span>
        </>
      }
    >
      <ul className="mx-auto max-w-3xl">
        {faqs.map((faq, i) => {
          const isOpen = open === i
          return (
            <li key={faq.q} className="border-b border-white/8">
              <h3>
                <button
                  type="button"
                  onClick={() => setOpen(isOpen ? null : i)}
                  aria-expanded={isOpen}
                  className="flex w-full items-start justify-between gap-6 py-6 text-left transition-colors hover:text-flame-400"
                >
                  <span className="font-display text-lg font-medium">{faq.q}</span>
                  <motion.span
                    animate={{ rotate: isOpen ? 45 : 0 }}
                    transition={{ duration: 0.25 }}
                    className="mt-1 shrink-0 text-flame-500"
                  >
                    <Plus size={20} />
                  </motion.span>
                </button>
              </h3>

              <AnimatePresence initial={false}>
                {isOpen && (
                  <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: 'auto', opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
                    className="overflow-hidden"
                  >
                    <p className="pr-12 pb-6 leading-relaxed text-ink-300">{faq.a}</p>
                  </motion.div>
                )}
              </AnimatePresence>
            </li>
          )
        })}
      </ul>
    </Section>
  )
}
