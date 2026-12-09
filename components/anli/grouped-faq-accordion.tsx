import { FaqHub } from '@/components/site/faq-hub'
import { Reveal } from '@/components/site/reveal'
import type { FaqItem } from '@/lib/data'
import { container, eyebrow } from '@/lib/ui'

export interface GroupedFaqAccordionProps {
  eyebrowText?: string
  heading?: string
  faqs?: FaqItem[]
}

export function GroupedFaqAccordion({
  eyebrowText = 'Procurement FAQ',
  heading = 'Answers for buyers, grouped by topic',
  faqs,
}: GroupedFaqAccordionProps) {
  return (
    <section id="sec-grouped-faq" className="border-t border-border bg-background py-16 md:py-20">
      <div className={container}>
        <Reveal>
          <p className={eyebrow}>{eyebrowText}</p>
          <h2 className="mt-3 max-w-2xl text-3xl font-extrabold tracking-tight text-foreground md:text-4xl">
            {heading}
          </h2>
        </Reveal>
        <Reveal delay={100} className="mt-10">
          <FaqHub faqs={faqs} />
        </Reveal>
      </div>
    </section>
  )
}
