import { QcCheckpoints, RegistryCard, TrademarkCard } from '@/components/site/credentials'
import { Reveal } from '@/components/site/reveal'
import { container, eyebrow } from '@/lib/ui'

export function CredentialsQc({
  eyebrowText = 'Brand credentials & QC',
  heading = 'A registered brand and a transparent QC protocol',
  logoUrl,
  legalName,
  uscc,
  founded,
  addressShort,
  trademarkTitle,
  trademarkNote,
}: {
  eyebrowText?: string
  heading?: string
  logoUrl?: string
  legalName?: string
  uscc?: string
  founded?: string
  addressShort?: string
  trademarkTitle?: string
  trademarkNote?: string
}) {
  return (
    <section id="sec-credentials-qc" className="border-t border-border bg-background py-16 md:py-20">
      <div className={container}>
        <Reveal>
          <p className={eyebrow}>{eyebrowText}</p>
          <h2 className="mt-3 max-w-2xl text-3xl font-extrabold tracking-tight text-foreground md:text-4xl">
            {heading}
          </h2>
        </Reveal>
        <div className="mt-10 grid gap-6 lg:grid-cols-3">
          <Reveal delay={0}>
            <TrademarkCard logoUrl={logoUrl} title={trademarkTitle} description={trademarkNote} />
          </Reveal>
          <Reveal delay={120}>
            <RegistryCard name={legalName} uscc={uscc} founded={founded} addressShort={addressShort} />
          </Reveal>
          <Reveal delay={240}>
            <QcCheckpoints />
          </Reveal>
        </div>
      </div>
    </section>
  )
}
