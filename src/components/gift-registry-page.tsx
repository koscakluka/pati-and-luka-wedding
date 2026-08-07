import { useState } from 'react'

import { giftRegistryCopy, giftRegistryPaths, gifts } from '../content/gifts'
import type { Gift } from '../content/gifts'
import type { Language } from '../content/invitation'
import type { GiftStatuses } from '../lib/gift-registry-store'
import { ExternalLinkIcon } from 'lucide-react'

const languageAbbreviations: Record<Language, string> = {
  en: 'EN',
  hr: 'HR',
  ro: 'RO',
}

const languages = ['en', 'hr', 'ro'] as const

function invitationHref(language: Language) {
  return language === 'en' ? '/' : `/${language}`
}

export function GiftRegistryPage({
  language,
  initialStatuses,
  registryGifts = gifts,
}: {
  language: Language
  initialStatuses: GiftStatuses
  registryGifts?: readonly Gift[]
}) {
  const copy = giftRegistryCopy[language]
  const [statuses, setStatuses] = useState(initialStatuses)
  const [pendingGiftId, setPendingGiftId] = useState<string>()
  const [error, setError] = useState<string>()

  async function updateGift(giftId: string) {
    const previous = statuses[giftId] ?? false
    const bought = !previous

    setError(undefined)
    setPendingGiftId(giftId)
    setStatuses((current) => ({ ...current, [giftId]: bought }))

    try {
      const response = await fetch(`/api/gifts/${encodeURIComponent(giftId)}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ bought }),
      })

      if (!response.ok) {
        throw new Error(`Gift update failed with status ${response.status}`)
      }
    } catch {
      setStatuses((current) => ({ ...current, [giftId]: previous }))
      setError(copy.updateError)
    } finally {
      setPendingGiftId(undefined)
    }
  }

  return (
    <main className="min-h-svh bg-burgundy-deep p-0.75 max-[560px]:p-0.5 print:bg-white print:p-0">
      <article
        className="registry-card relative min-h-[calc(100svh-6px)] overflow-hidden border border-[rgba(125,13,43,0.74)] bg-paper px-[clamp(1.5rem,6vw,6rem)] pt-[clamp(5.5rem,9vw,8rem)] pb-[clamp(3rem,7vw,6rem)] max-[560px]:min-h-[calc(100svh-4px)] max-[560px]:px-5 max-[560px]:pt-30 max-[560px]:pb-12 print:min-h-screen"
        aria-labelledby="registry-title"
      >
        <header
          className="relative z-2 mx-auto w-[min(100%,54rem)] text-center"
          lang={copy.htmlLang}
        >
          <a
            className="absolute top-[calc(clamp(5.5rem,9vw,8rem)*-1+1.5rem)] left-0 text-[0.72rem] font-semibold tracking-[0.08em] text-[rgba(101,8,31,0.72)] uppercase no-underline hover:text-burgundy-deep focus-visible:outline-2 focus-visible:outline-offset-[3px] focus-visible:outline-antique-gold max-[560px]:top-[-5.6rem] max-[560px]:left-[0.15rem] max-[560px]:max-w-32 max-[560px]:leading-normal"
            href={invitationHref(language)}
          >
            <span aria-hidden="true">&larr;</span> {copy.backToInvitation}
          </a>

          <nav
            aria-label={copy.switcherLabel}
            className="absolute top-[calc(clamp(5.5rem,9vw,8rem)*-1+0.9rem)] right-0 z-5 flex gap-[0.2rem] rounded-full border border-[rgba(125,13,43,0.2)] bg-[rgba(255,250,240,0.84)] p-1 shadow-[0_5px_20px_rgba(77,29,27,0.08)] backdrop-blur-sm max-[560px]:-top-26 print:hidden"
          >
            {languages.map((item) => (
              <a
                aria-current={item === language ? 'page' : undefined}
                className="grid h-8 w-[2.4rem] place-items-center rounded-full text-[0.67rem] font-semibold tracking-widest text-[rgba(101,8,31,0.68)] no-underline transition-[color,background-color,box-shadow] duration-160 ease-[ease] hover:bg-[rgba(125,13,43,0.08)] hover:text-burgundy-deep focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-antique-gold aria-[current=page]:bg-burgundy aria-[current=page]:text-paper aria-[current=page]:shadow-[0_3px_10px_rgba(101,8,31,0.22)] max-[560px]:w-9"
                href={giftRegistryPaths[item]}
                key={item}
                lang={item}
              >
                {languageAbbreviations[item]}
              </a>
            ))}
          </nav>

          <p className="font-script text-[clamp(2rem,4vw,3.2rem)] leading-none text-antique-gold">
            Patricia &amp; Luka
          </p>
          <h1
            className="mt-[0.8rem] text-balance font-display text-[clamp(3.7rem,8vw,6.6rem)] leading-[0.9] font-normal text-burgundy max-[560px]:text-[clamp(3.4rem,18vw,5rem)]"
            id="registry-title"
          >
            {copy.title}
          </h1>
          <p className="mx-auto mt-6 w-[min(100%,46rem)] text-balance font-display text-[clamp(1.15rem,2.3vw,1.55rem)] leading-[1.55] text-[rgba(101,8,31,0.78)] max-[560px]:text-[1.16rem]">
            {copy.introduction}
          </p>
        </header>

        <div
          className="registry-ornament relative z-2 mx-auto my-[clamp(2rem,5vw,3.5rem)] grid w-[min(100%,24rem)] grid-cols-[minmax(2rem,1fr)_auto_minmax(2rem,1fr)] items-center gap-[0.8rem] text-antique-gold"
          aria-hidden="true"
        >
          <span />
          <i className="text-[0.55rem] not-italic">&#9670;</i>
          <span />
        </div>

        {registryGifts.length === 0 ? (
          <p
            className="relative z-2 mx-auto my-[clamp(3rem,9vw,7rem)] w-[min(100%,35rem)] border-y border-[rgba(168,132,71,0.36)] p-[clamp(2rem,5vw,3.5rem)] text-balance text-center font-display text-[clamp(1.3rem,3vw,1.8rem)] leading-normal text-[rgba(101,8,31,0.72)] max-[560px]:my-12 max-[560px]:px-3"
            lang={copy.htmlLang}
          >
            {copy.empty}
          </p>
        ) : (
          <ul
            className="relative z-2 mx-auto grid max-w-300 grid-cols-[repeat(auto-fit,minmax(min(100%,18rem),1fr))] gap-[clamp(1rem,2.5vw,1.75rem)]"
            lang={copy.htmlLang}
          >
            {registryGifts.map((gift) => {
              const bought = statuses[gift.id] ?? false
              const pending = pendingGiftId === gift.id
              const giftCopy = gift.copy[language]

              return (
                <li
                  className={`flex min-h-76 flex-col border p-[clamp(1.5rem,3vw,2.2rem)] shadow-[0_14px_40px_rgba(101,8,31,0.06)] ${bought ? 'border-[rgba(168,132,71,0.35)] bg-[rgba(235,226,207,0.38)]' : 'border-[rgba(125,13,43,0.22)] bg-[rgba(255,253,247,0.7)]'}`}
                  key={gift.id}
                >
                  <p
                    className={`mb-[1.4rem] text-[0.67rem] font-semibold tracking-[0.17em] uppercase ${bought ? 'text-[rgba(101,8,31,0.58)]' : 'text-antique-gold'}`}
                  >
                    {bought ? copy.bought : copy.available}
                  </p>
                  <div className="flex flex-col gap-2 mb-8">
                    <h2 className="font-display text-[clamp(2rem,4vw,2.7rem)] leading-none font-medium text-burgundy">
                      {giftCopy.name}
                    </h2>
                    {giftCopy.details && (
                      <p className="mt-4 mb-8 font-display text-[1.18rem] leading-normal text-[rgba(101,8,31,0.7)]">
                        {giftCopy.details}
                      </p>
                    )}
                  </div>
                  <div className="mt-auto grid gap-[0.7rem]">
                    {!bought && (
                      <a
                        className="min-h-[2.9rem] border border-burgundy bg-burgundy px-4 py-[0.8rem] text-center text-[0.7rem] font-semibold tracking-widest text-paper uppercase no-underline transition-[color,background-color,opacity] duration-160 ease-[ease] hover:bg-burgundy-deep focus-visible:outline-2 focus-visible:outline-offset-[3px] focus-visible:outline-antique-gold"
                        href={gift.url}
                        rel="noreferrer"
                        target="_blank"
                      >
                        {copy.viewGift}
                        <ExternalLinkIcon className="inline-block w-4 h-4 ml-0.5 text-white" />
                      </a>
                    )}
                    <button
                      className="min-h-[2.9rem] cursor-pointer border border-burgundy bg-transparent px-4 py-[0.8rem] text-center text-[0.7rem] font-semibold tracking-widest text-burgundy uppercase transition-[color,background-color,opacity] duration-160 ease-[ease] enabled:hover:bg-burgundy-deep enabled:hover:text-paper focus-visible:outline-2 focus-visible:outline-offset-[3px] focus-visible:outline-antique-gold disabled:cursor-wait disabled:opacity-[0.52]"
                      disabled={pendingGiftId !== undefined}
                      onClick={() => updateGift(gift.id)}
                      type="button"
                    >
                      {pending
                        ? copy.updating
                        : bought
                          ? copy.markAvailable
                          : copy.markBought}
                    </button>
                  </div>
                </li>
              )
            })}
          </ul>
        )}

        <p
          aria-live="polite"
          className="relative z-2 mx-auto mt-6 min-h-6 text-center text-[0.8rem] font-medium text-burgundy-deep"
          role="status"
        >
          {error}
        </p>
      </article>
    </main>
  )
}
