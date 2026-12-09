'use client'

import { useState } from 'react'
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from '@/components/ui/accordion'
import { FAQS, FAQ_TOPICS, type FaqItem } from '@/lib/data'
import { cn } from '@/lib/utils'

export function FaqHub({ faqs = FAQS }: { faqs?: FaqItem[] }) {
  const activeFaqs = faqs.length ? faqs : FAQS
  const topics = Array.from(new Set(activeFaqs.map((f) => f.topic)))
  const orderedTopics = topics.length ? topics : FAQ_TOPICS
  const [topic, setTopic] = useState<string>(orderedTopics[0])
  const visibleGroups =
    topic === '__all__'
      ? orderedTopics.map((t) => ({ name: t, items: activeFaqs.filter((f) => f.topic === t) }))
      : [{ name: topic, items: activeFaqs.filter((f) => f.topic === topic) }]

  return (
    <div className="grid gap-8 lg:grid-cols-[280px_minmax(0,1fr)] lg:gap-12">
      <div className="min-w-0 lg:sticky lg:top-24 lg:self-start">
        <p id="faq-topics" className="mb-3 font-mono text-xs font-semibold uppercase tracking-widest text-muted-foreground">
          Topics
        </p>
        <ul aria-labelledby="faq-topics" className="flex gap-2 overflow-x-auto pb-1 lg:flex-col lg:overflow-visible">
          {orderedTopics.map((t) => {
            const count = activeFaqs.filter((f) => f.topic === t).length
            const active = t === topic
            return (
              <li key={t} className="shrink-0">
                <button
                  type="button"
                  data-faq-topic={t}
                  aria-pressed={active}
                  onClick={() => setTopic(t)}
                  className={cn(
                    'flex w-full items-center justify-between gap-3 rounded-md border px-3.5 py-2.5 text-left text-sm font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring active:scale-[0.98]',
                    active
                      ? 'border-primary bg-primary text-primary-foreground'
                      : 'border-border bg-background text-foreground hover:bg-accent',
                  )}
                >
                  <span>{t}</span>
                  <span className={cn('font-mono text-xs tabular-nums', active ? 'text-primary-foreground' : 'text-muted-foreground')}>{count}</span>
                </button>
              </li>
            )
          })}
          <li className="shrink-0">
            <button
              type="button"
              data-faq-topic="__all__"
              aria-pressed={topic === '__all__'}
              onClick={() => setTopic('__all__')}
              className={cn(
                'flex w-full items-center justify-between gap-3 rounded-md border px-3.5 py-2.5 text-left text-sm font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring active:scale-[0.98]',
                topic === '__all__'
                  ? 'border-primary bg-primary text-primary-foreground'
                  : 'border-border bg-background text-foreground hover:bg-accent',
              )}
            >
              <span>All Topics</span>
              <span className={cn('font-mono text-xs tabular-nums', topic === '__all__' ? 'text-primary-foreground' : 'text-muted-foreground')}>{activeFaqs.length}</span>
            </button>
          </li>
        </ul>
      </div>

      <div className="space-y-8">
        {visibleGroups.map((group) => (
          <div key={group.name}>
            <h3 className="mb-2 font-heading text-xl font-bold text-foreground">{group.name}</h3>
            <Accordion
              key={`${topic}-${group.name}`}
              type="multiple"
              defaultValue={group.name === orderedTopics[0] ? ['q-0'] : []}
              className="w-full"
            >
              {group.items.map((f, i) => (
                <AccordionItem key={f.q} value={`q-${i}`}>
                  <AccordionTrigger className="text-left text-base font-semibold text-foreground">{f.q}</AccordionTrigger>
                  <AccordionContent className="text-base leading-relaxed text-muted-foreground">{f.a}</AccordionContent>
                </AccordionItem>
              ))}
            </Accordion>
          </div>
        ))}
      </div>
    </div>
  )
}
