import { invitationCopy, languages } from '../content/invitation'
import type { Language } from '../content/invitation'
import { giftRegistryPaths } from '../content/gifts'
import type { CSSProperties } from 'react'

const languageAbbreviations: Record<Language, string> = {
  en: 'EN',
  hr: 'HR',
  ro: 'RO',
}

function Ornament() {
  return (
    <div
      aria-hidden="true"
      className="registry-ornament relative z-2 mx-auto mt-2.5 mb-[clamp(2rem,5vw,3.5rem)] grid w-[min(100%,24rem)] grid-cols-[minmax(2rem,1fr)_auto_minmax(2rem,1fr)] items-center gap-[0.8rem] text-antique-gold"
    >
      <span />
      <i className="text-[0.55rem] not-italic">&#9670;</i>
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
    <main className="min-h-svh bg-burgundy-deep p-0.75 max-[560px]:p-0.5 print:bg-white print:p-0">
      <article
        className="invitation-card relative isolate grid min-h-[calc(100svh-6px)] grid-cols-[minmax(20rem,0.86fr)_minmax(31rem,1.14fr)] overflow-hidden border border-[rgba(125,13,43,0.74)] bg-paper max-[850px]:block max-[560px]:min-h-[calc(100svh-4px)] print:min-h-screen"
        aria-labelledby="invitation-title"
      >
        <OrchidIllustration />

        <nav
          aria-label={copy.switcherLabel}
          className="absolute top-[clamp(1.2rem,2.5vw,2.2rem)] right-[clamp(1.2rem,2.5vw,2.2rem)] z-5 flex gap-[0.2rem] rounded-full border border-[rgba(125,13,43,0.2)] bg-[rgba(255,250,240,0.84)] p-1 shadow-[0_5px_20px_rgba(77,29,27,0.08)] backdrop-blur-sm max-[560px]:top-4 max-[560px]:right-4 print:hidden"
        >
          {languages.map((item) => (
            <a
              aria-current={item === language ? 'page' : undefined}
              className="grid h-8 w-[2.4rem] place-items-center rounded-full text-[0.67rem] font-semibold tracking-widest text-[rgba(101,8,31,0.68)] no-underline transition-[color,background-color,box-shadow] duration-160 ease-[ease] hover:bg-[rgba(125,13,43,0.08)] hover:text-burgundy-deep focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-antique-gold aria-[current=page]:bg-burgundy aria-[current=page]:text-paper aria-[current=page]:shadow-[0_3px_10px_rgba(101,8,31,0.22)] max-[560px]:w-9"
              href={languageHref(item)}
              key={item}
              lang={item}
              title={invitationCopy[item].languageName}
            >
              {languageAbbreviations[item]}
            </a>
          ))}
        </nav>

        <div
          className="invitation-copy relative z-2 col-start-2 w-[min(100%,48rem)] self-center py-[clamp(5.6rem,8vh,7rem)] pr-[clamp(3rem,6vw,6.5rem)] pb-[clamp(3.5rem,6vh,5.5rem)] pl-8 text-center max-[850px]:mx-auto max-[850px]:min-h-[calc(100svh-6px)] max-[850px]:w-[min(100%,43rem)] max-[850px]:px-[2.2rem] max-[850px]:pt-26 max-[850px]:pb-14 max-[560px]:min-h-[calc(100svh-4px)] max-[560px]:px-[1.45rem] max-[560px]:pt-[5.8rem] max-[560px]:pb-12"
          lang={copy.htmlLang}
        >
          <p className="mx-auto max-w-176 text-[clamp(0.7rem,1.2vw,0.98rem)] leading-[1.65] font-medium tracking-[clamp(0.18em,0.35vw,0.34em)] uppercase">
            {copy.invitation}
          </p>

          <h1
            className="mx-auto mt-[clamp(1.7rem,4vh,3.25rem)] max-w-[10ch] text-balance font-display text-[clamp(4.2rem,8vw,7.5rem)] leading-[0.78] font-normal tracking-[0.015em] text-antique-gold max-[560px]:mt-7 max-[560px]:text-[clamp(3.7rem,19vw,5.5rem)]"
            id="invitation-title"
          >
            {copy.ceremonyTitle}
          </h1>

          <p className="mt-[clamp(2rem,4.5vh,3.6rem)] whitespace-nowrap font-script text-[clamp(3.2rem,6.5vw,6.1rem)] leading-none font-normal text-burgundy max-[560px]:mt-8 max-[560px]:text-[clamp(2.75rem,13.5vw,4.4rem)]">
            {copy.names}
          </p>

          <Ornament />

          <section className="grid gap-[0.7rem]" aria-label={copy.date}>
            <p className="text-[clamp(0.86rem,1.45vw,1.15rem)] leading-[1.55] font-semibold tracking-[clamp(0.14em,0.3vw,0.24em)] uppercase">
              {copy.date}
            </p>
            <address className="grid gap-[0.28rem] text-[clamp(0.75rem,1.25vw,0.98rem)] leading-normal font-medium tracking-[clamp(0.08em,0.22vw,0.17em)] not-italic uppercase [&_strong]:font-medium">
              <span>{copy.ceremonyVenue}</span>
              <strong>{copy.ceremonyAddress}</strong>
              <span>{copy.ceremonyTime}</span>
            </address>
          </section>

          <section className="mt-[clamp(2rem,4vh,3.4rem)] grid gap-[0.7rem] max-[560px]:mt-8">
            <p className="mx-auto max-w-132 text-[clamp(0.78rem,1.35vw,1.05rem)] leading-[1.55] font-medium tracking-[clamp(0.09em,0.25vw,0.19em)] text-antique-gold uppercase">
              {copy.celebration}
            </p>
            <address className="grid gap-[0.28rem] text-[clamp(0.75rem,1.25vw,0.98rem)] leading-normal font-medium tracking-[clamp(0.08em,0.22vw,0.17em)] not-italic uppercase [&_strong]:font-medium">
              <span>{copy.receptionTime}</span>
              <strong>{copy.receptionVenue}</strong>
              <span>{copy.receptionAddress}</span>
              <span>{copy.receptionTown}</span>
            </address>
          </section>

          <Ornament />

          <p className="mt-[clamp(1.4rem,3vh,2.4rem)] text-[clamp(0.86rem,1.45vw,1.15rem)] leading-[1.55] font-semibold tracking-[clamp(0.14em,0.3vw,0.24em)] uppercase">
            {copy.closing}
          </p>

          <a
            className="mt-[clamp(1.5rem,3vh,2.25rem)] inline-flex min-h-11 items-center justify-center px-2 py-2.5 text-[clamp(0.68rem,1vw,0.8rem)] leading-normal font-semibold tracking-[0.14em] text-burgundy uppercase no-underline decoration-antique-gold decoration-1 underline-offset-5 transition-colors duration-160 hover:text-burgundy-deep hover:underline focus-visible:underline focus-visible:outline-2 focus-visible:outline-offset-3 focus-visible:outline-antique-gold print:hidden"
            href={giftRegistryPaths[language]}
          >
            {copy.giftListLink}
          </a>
        </div>
      </article>
    </main>
  )
}

function OrchidIllustration() {
  return (
    <div
      aria-hidden="true"
      className="orchid-illustration pointer-events-none absolute inset-y-0 left-0 z-1 h-full w-screen overflow-visible"
      style={
        {
          '--orchid-image': `url(${import.meta.env.BASE_URL}orchid.svg)`,
        } as CSSProperties
      }
    >
      <span className="orchid-layer mask-[19%] max-[850px]:mask-[3%] absolute top-0 left-0 block h-1/2 w-full border-0 bg-burgundy p-0" />
      <span className="orchid-layer mask-[7%] max-[850px]:mask-[95%] absolute top-1/2 left-0 block h-1/2 w-full scale-y-[-1] border-0 bg-antique-gold p-0" />
    </div>
  )
}
