import { Quote } from 'lucide-react'
import { Reveal } from './ui/Reveal'
import { testimonials } from '../data/site'

export function Testimonials() {
  return (
    <section className="border-y border-white/8 bg-ink-900/30 py-20 sm:py-24">
      <div className="container-x">
        <div className="grid gap-5 md:grid-cols-3">
          {testimonials.map((item, i) => (
            <Reveal key={item.author + i} delay={i * 0.1}>
              <figure className="flex h-full flex-col rounded-2xl border border-white/8 bg-ink-950/60 p-7">
                <Quote size={22} className="mb-5 shrink-0 text-flame-500" />
                <blockquote className="flex-1 leading-relaxed text-ink-100">
                  „{item.quote}“
                </blockquote>
                <figcaption className="mt-6 border-t border-white/8 pt-5">
                  <p className="font-display font-medium">{item.author}</p>
                  <p className="text-sm text-ink-500">{item.role}</p>
                </figcaption>
              </figure>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
