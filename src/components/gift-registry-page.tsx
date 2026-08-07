import { useState } from 'react'

import { giftRegistryCopy, giftRegistryPaths, gifts } from '../content/gifts'
import type { Gift } from '../content/gifts'
import type { Language } from '../content/invitation'
import type { GiftStatuses } from '../lib/gift-registry-store'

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
    <main className="registry-page">
      <article className="registry-card" aria-labelledby="registry-title">
        <header className="registry-header" lang={copy.htmlLang}>
          <a className="registry-back" href={invitationHref(language)}>
            <span aria-hidden="true">&larr;</span> {copy.backToInvitation}
          </a>

          <nav aria-label={copy.switcherLabel} className="language-switcher">
            {languages.map((item) => (
              <a
                aria-current={item === language ? 'page' : undefined}
                href={giftRegistryPaths[item]}
                key={item}
                lang={item}
              >
                {languageAbbreviations[item]}
              </a>
            ))}
          </nav>

          <p className="registry-kicker">Patricia &amp; Luka</p>
          <h1 id="registry-title">{copy.title}</h1>
          <p className="registry-introduction">{copy.introduction}</p>
        </header>

        <div className="registry-ornament" aria-hidden="true">
          <span />
          <i>&#9670;</i>
          <span />
        </div>

        {registryGifts.length === 0 ? (
          <p className="registry-empty" lang={copy.htmlLang}>
            {copy.empty}
          </p>
        ) : (
          <ul className="gift-list" lang={copy.htmlLang}>
            {registryGifts.map((gift) => {
              const bought = statuses[gift.id] ?? false
              const pending = pendingGiftId === gift.id
              const giftCopy = gift.copy[language]

              return (
                <li
                  className={
                    bought ? 'gift-card gift-card-bought' : 'gift-card'
                  }
                  key={gift.id}
                >
                  <p className="gift-status">
                    {bought ? copy.bought : copy.available}
                  </p>
                  <h2>{giftCopy.name}</h2>
                  <p className="gift-details">{giftCopy.details}</p>
                  <div className="gift-actions">
                    {!bought && (
                      <a href={gift.url} rel="noreferrer" target="_blank">
                        {copy.viewGift}
                        <span aria-hidden="true"> &#8599;</span>
                      </a>
                    )}
                    <button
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

        <p aria-live="polite" className="registry-error" role="status">
          {error}
        </p>
      </article>
    </main>
  )
}
