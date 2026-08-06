import { OrchidIllustration } from './orchid-illustration'
import { invitationCopy, languages } from '../content/invitation'
import type { Language } from '../content/invitation'

const languageAbbreviations: Record<Language, string> = {
  en: 'EN',
  hr: 'HR',
  ro: 'RO',
}

function Ornament() {
  return (
    <div aria-hidden="true" className="ornament">
      <span />
      <svg viewBox="0 0 66 18">
        <path d="M1 9h11c7 0 8-6 13-6 4 0 5 6 8 6s4-6 8-6c5 0 6 6 13 6h11" />
        <circle cx="33" cy="9" r="2.3" />
      </svg>
      <span />
    </div>
  )
}

function languageHref(language: Language) {
  const basePath = import.meta.env.BASE_URL.replace(/\/$/, '')

  return language === 'en' ? `${basePath}/` : `${basePath}/${language}`
}

export function HomePage({ language }: { language: Language }) {
  const copy = invitationCopy[language]

  return (
    <main className="invitation-page">
      <article className="invitation-card" aria-labelledby="invitation-title">
        <OrchidIllustration />

        <nav aria-label={copy.switcherLabel} className="language-switcher">
          {languages.map((item) => (
            <a
              aria-current={item === language ? 'page' : undefined}
              href={languageHref(item)}
              key={item}
              lang={item}
              title={invitationCopy[item].languageName}
            >
              {languageAbbreviations[item]}
            </a>
          ))}
        </nav>

        <div className="invitation-copy" lang={copy.htmlLang}>
          <p className="invitation-lead">{copy.invitation}</p>

          <h1 id="invitation-title">{copy.ceremonyTitle}</h1>

          <p className="couple-names">{copy.names}</p>

          <Ornament />

          <section className="event-details" aria-label={copy.date}>
            <p className="event-date">{copy.date}</p>
            <address>
              <span>{copy.ceremonyVenue}</span>
              <strong>{copy.ceremonyAddress}</strong>
              <span>{copy.ceremonyTime}</span>
            </address>
          </section>

          <section className="reception-details">
            <p className="celebration-intro">{copy.celebration}</p>
            <address>
              <span>{copy.receptionTime}</span>
              <strong>{copy.receptionVenue}</strong>
              <span>{copy.receptionAddress}</span>
              <span>{copy.receptionTown}</span>
            </address>
          </section>

          <Ornament />

          <p className="invitation-closing">{copy.closing}</p>
        </div>
      </article>
    </main>
  )
}
