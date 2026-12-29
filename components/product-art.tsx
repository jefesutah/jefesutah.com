import { cn } from '@/lib/utils'
import type { Product } from '@/lib/products'

export function ProductArt({
  id,
  className,
}: {
  id: Product['id']
  className?: string
}) {
  return (
    <div className={cn('relative', className)} aria-hidden="true">
      {id === 'mailguard' && <MailguardArt />}
      {id === 'missionconnect' && <MissionArt />}
      {id === 'reframe' && <ReframeArt />}
    </div>
  )
}

function MailguardArt() {
  return (
    <div className="flex h-full flex-col justify-center gap-3 p-6 sm:p-8">
      <Stamp
        label="Message"
        verdict="Safe"
        tone="clear"
        meta="Threat low · Fraud clear"
      />
      <Stamp
        label="Message"
        verdict="Suspicious"
        tone="hold"
        meta="Threat cautious · Fraud clear"
        featured
      />
      <Stamp
        label="Fraud"
        verdict="Dangerous"
        tone="stop"
        meta="Threat high · Held before the inbox"
      />
      <p className="px-1 text-center font-mono text-[10px] tracking-wide text-[#5e574e] uppercase">
        Illustrative stamps — you act in your own mailbox
      </p>
    </div>
  )
}

function Stamp({
  label,
  verdict,
  meta,
  tone,
  featured = false,
}: {
  label: string
  verdict: string
  meta: string
  tone: 'clear' | 'hold' | 'stop'
  featured?: boolean
}) {
  const toneClass = {
    clear: 'text-[#0f6e6b]',
    hold: 'text-[#9a5b12]',
    stop: 'text-[#9f2d2d]',
  }[tone]

  return (
    <div
      className={cn(
        'rounded-xl border border-[#e3d9cc] bg-[#fffdf8] px-4 py-3 shadow-sm',
        featured && 'scale-[1.02] shadow-md ring-1 ring-[#1c2430]/10',
      )}
    >
      <div className="flex items-baseline justify-between gap-3">
        <p className="font-mono text-[10px] tracking-[0.16em] text-[#8a8175] uppercase">
          {label}
        </p>
        <p className={cn('font-display text-2xl leading-none', toneClass)}>
          {verdict}
        </p>
      </div>
      <p className="mt-2 text-xs text-[#5e574e]">{meta}</p>
      <div className="mt-3 flex gap-2">
        <span className="rounded-full bg-[#1c2430] px-2.5 py-1 text-[10px] font-semibold tracking-wide text-[#f6f1e8] uppercase">
          {tone === 'clear' ? 'Not safe?' : 'Allow / Trust'}
        </span>
        <span className="rounded-full border border-[#e3d9cc] px-2.5 py-1 text-[10px] font-semibold tracking-wide text-[#5e574e] uppercase">
          Block
        </span>
      </div>
    </div>
  )
}

function MissionArt() {
  return (
    <div className="flex h-full flex-col justify-center p-6 sm:p-8">
      <div className="overflow-hidden rounded-2xl border border-[#e3d9cc] bg-[#fffdf8] shadow-sm">
        <div className="border-b border-[#e3d9cc] bg-[#f8efe4] px-5 py-4">
          <p className="font-mono text-[10px] tracking-[0.16em] text-[#9a5b12] uppercase">
            Journal · private
          </p>
          <p className="mt-2 font-display text-2xl leading-snug text-[#1c1915]">
            An answer to prayer, written while it is still fresh.
          </p>
        </div>
        <div className="space-y-3 px-5 py-4">
          {[
            ['Feed', 'Post once, family follows'],
            ['Photos', 'Every photo, one library'],
            ['Service map', 'Areas, transfers, companions'],
          ].map(([title, body]) => (
            <div key={title} className="flex items-baseline justify-between gap-4">
              <p className="text-sm font-semibold text-[#1c1915]">{title}</p>
              <p className="text-right text-xs text-[#5e574e]">{body}</p>
            </div>
          ))}
        </div>
        <div className="flex items-center justify-between border-t border-[#e3d9cc] px-5 py-3">
          <p className="font-mono text-[10px] tracking-[0.14em] text-[#8a8175] uppercase">
            Followers · approved
          </p>
          <p className="text-xs text-[#5e574e]">Family follows with you</p>
        </div>
      </div>
    </div>
  )
}

function ReframeArt() {
  const stops = [
    { n: '01', name: 'Clock tower', state: 'Matched' },
    { n: '02', name: 'Town square', state: 'Matched' },
    { n: '03', name: 'Riverside mural', state: 'Matched' },
    { n: '04', name: 'Main Street Grill', state: 'Destination' },
  ]

  return (
    <div className="flex h-full flex-col justify-center p-6 sm:p-8">
      <div className="rounded-2xl border border-[#e3d9cc] bg-[#fffdf8] p-5 shadow-sm">
        <p className="font-mono text-[10px] tracking-[0.16em] text-[#2c6b45] uppercase">
          Find the Spot · Match the Shot
        </p>
        <ol className="mt-4 space-y-3">
          {stops.map((stop) => (
            <li key={stop.n} className="flex items-center gap-3">
              <span className="inline-flex size-9 shrink-0 items-center justify-center rounded-full bg-[#1c3326] font-mono text-xs text-[#f6f1e8]">
                {stop.n}
              </span>
              <span className="flex-1 text-sm font-semibold text-[#1c1915]">
                {stop.name}
              </span>
              <span className="font-mono text-[10px] tracking-wide text-[#5e574e] uppercase">
                {stop.state}
              </span>
            </li>
          ))}
        </ol>
        <div className="mt-5 rounded-xl bg-[#1c3326] px-4 py-4 text-[#f6f1e8]">
          <p className="font-mono text-[10px] tracking-[0.16em] text-[#b7d7c4] uppercase">
            Reward unlocked
          </p>
          <p className="mt-1 font-display text-2xl leading-tight">
            Free appetizer with an entrée.
          </p>
          <p className="mt-2 text-xs text-[#d5e6db]">
            Example Reward — redeemed with a Store PIN.
          </p>
        </div>
      </div>
    </div>
  )
}
