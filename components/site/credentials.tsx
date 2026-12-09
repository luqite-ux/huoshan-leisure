import { ClipboardCheck, FileText, ShieldCheck, Users } from 'lucide-react'
import { ASSET, COMPANY } from '@/lib/data'

export function TrademarkCard({
  logoUrl = `${ASSET}/logo-mark.png`,
  title = 'Huoshan HS Mark',
  description = 'The flame-and-mountain HS mark identifies products made at our Ningbo plant and is available for private-label co-branding on request.',
}: {
  logoUrl?: string
  title?: string
  description?: string
}) {
  return (
    <div className="flex h-full flex-col rounded-xl border border-border bg-background p-6">
      <p className="font-mono text-xs font-semibold uppercase tracking-widest text-muted-foreground">Registered trademark</p>
      <div className="mt-4 flex flex-1 items-center justify-center rounded-lg border border-border bg-background p-6">
        <img src={logoUrl} alt="Registered Huoshan HS flame trademark" loading="eager" decoding="sync" className="h-40 w-auto object-contain" />
      </div>
      <h3 className="mt-5 font-heading text-lg font-bold text-foreground">{title}</h3>
      <p className="mt-1 text-sm leading-relaxed text-muted-foreground">{description}</p>
    </div>
  )
}

export function RegistryCard({
  name = COMPANY.name,
  uscc = COMPANY.uscc,
  founded = COMPANY.founded,
  addressShort = COMPANY.addressShort,
}: {
  name?: string
  uscc?: string
  founded?: string
  addressShort?: string
}) {
  const rows = [
    ['Registered name', name],
    ['USCC', uscc],
    ['Founded', founded],
    ['Address', addressShort],
  ]
  return (
    <div className="flex h-full flex-col rounded-xl border border-border bg-background p-6">
      <p className="font-mono text-xs font-semibold uppercase tracking-widest text-muted-foreground">Enterprise registration</p>
      <FileText className="mt-4 size-8 text-primary" aria-hidden />
      <h3 className="mt-3 font-heading text-lg font-bold text-foreground">Official Registry Facts</h3>
      <dl className="mt-4 flex flex-col divide-y divide-border text-sm">
        {rows.map(([k, v]) => (
          <div key={k} className="flex flex-col gap-0.5 py-3 first:pt-0">
            <dt className="text-xs font-medium text-muted-foreground">{k}</dt>
            <dd className={k === 'USCC' || k === 'Founded' ? 'font-mono tabular-nums text-foreground' : 'text-foreground'}>{v}</dd>
          </div>
        ))}
      </dl>
    </div>
  )
}

export const QC_POINTS = [
  { icon: ClipboardCheck, title: 'In-Process QC', text: 'Checks at cutting, sewing and finishing stations before goods reach packing.' },
  { icon: Users, title: '3rd-Party Inspection Supported', text: 'Your appointed inspector is welcome at the plant, with goods staged for sampling.' },
  { icon: FileText, title: 'Pre-Shipment Test Reports on Request', text: 'Tell us the tests your market needs and we will arrange the reports.' },
  { icon: ShieldCheck, title: 'Collaborative Issue Resolution', text: 'If a concern appears, we review batch records with you and agree the next step together.' },
]

export function QcCheckpoints() {
  return (
    <div className="flex h-full flex-col rounded-xl border border-border bg-background p-6">
      <p className="font-mono text-xs font-semibold uppercase tracking-widest text-muted-foreground">QC protocol</p>
      <h3 className="mt-3 font-heading text-lg font-bold text-foreground">4 Transparent QC Checkpoints</h3>
      <ul className="mt-4 flex flex-col gap-4">
        {QC_POINTS.map(({ icon: Icon, title, text }) => (
          <li key={title} className="flex gap-3">
            <Icon className="mt-0.5 size-5 shrink-0 text-primary" aria-hidden />
            <div>
              <p className="text-sm font-semibold text-foreground">{title}</p>
              <p className="text-sm leading-relaxed text-muted-foreground">{text}</p>
            </div>
          </li>
        ))}
      </ul>
    </div>
  )
}
