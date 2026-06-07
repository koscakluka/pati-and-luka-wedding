import { useEffect, useRef, useState } from 'react'

import { civilCeremonyPage } from '../content/civil-ceremony'

export function HomePage() {
  const { hero, sections } = civilCeremonyPage
  const heroRef = useRef<HTMLElement | null>(null)
  const [isPastHero, setIsPastHero] = useState(false)
  const [openScheduleMomentId, setOpenScheduleMomentId] = useState<string | null>(null)

  useEffect(() => {
    const node = heroRef.current

    if (!node || typeof IntersectionObserver === 'undefined') {
      return
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        setIsPastHero(!entry.isIntersecting)
      },
      {
        threshold: 0.35,
      },
    )

    observer.observe(node)

    return () => {
      observer.disconnect()
    }
  }, [])

  return (
    <main className="mx-auto flex min-h-screen w-full max-w-6xl flex-col gap-6 px-4 py-6 sm:px-6 lg:px-8">
      <section
        aria-labelledby="hero-title"
        className="relative overflow-hidden rounded-[2rem] border border-[#d7c1b8] bg-[linear-gradient(160deg,rgba(255,249,244,0.98),rgba(246,233,227,0.88)_55%,rgba(235,222,214,0.82))] px-6 py-8 shadow-[0_24px_80px_rgba(78,39,32,0.12)] backdrop-blur sm:px-8 sm:py-10 lg:px-12 lg:py-14"
        id="top"
        ref={heroRef}
      >
        <div className="absolute inset-x-0 top-0 h-px bg-[linear-gradient(90deg,transparent,rgba(123,63,69,0.5),transparent)]" />
        <div className="flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between">
          <div className="max-w-3xl space-y-5 rise-in">
            <p className="text-sm font-semibold uppercase tracking-[0.32em] text-[#7b3f45]">
              {hero.eyebrow}
            </p>
            <div className="space-y-4">
              <h1
                className="font-[Fraunces] text-5xl leading-none text-[#38211f] sm:text-6xl lg:text-7xl"
                id="hero-title"
              >
                {hero.title}
              </h1>
              <p className="max-w-xl text-base leading-7 text-[#5f4c48] sm:text-lg">
                {hero.welcome}
              </p>
            </div>
            <div className="flex flex-wrap gap-3 text-sm text-[#5f4c48]">
              <span className="rounded-full border border-[#d6beb5] bg-[rgba(255,255,255,0.58)] px-3 py-1.5 uppercase tracking-[0.18em] text-[#7b3f45]">
                Formal vows, then easy celebrations
              </span>
              <span className="rounded-full border border-[#d6beb5] bg-[rgba(255,255,255,0.58)] px-3 py-1.5 uppercase tracking-[0.18em] text-[#7b3f45]">
                Mobile-first guest guide
              </span>
            </div>
          </div>

          <div className="grid gap-4 rounded-[1.75rem] border border-[#d9c5bb] bg-[rgba(255,255,255,0.74)] p-5 text-sm text-[#4f3d39] shadow-[inset_0_1px_0_rgba(255,255,255,0.7)] sm:min-w-72 rise-in">
            <div>
              <p className="text-xs uppercase tracking-[0.24em] text-[#8f6a67]">Date</p>
              <p className="mt-1 text-base font-semibold">{hero.date}</p>
            </div>
            <div>
              <p className="text-xs uppercase tracking-[0.24em] text-[#8f6a67]">Place</p>
              <p className="mt-1 text-base font-semibold">{hero.place}</p>
            </div>
            <a
              className="inline-flex w-fit items-center rounded-full border border-[#b87076] bg-[#7b3f45] px-4 py-2 text-sm font-semibold text-[#fff7f2] no-underline transition hover:bg-[#67343a]"
              href="#schedule"
            >
              {hero.jumpLabel}
            </a>
            <p className="text-xs uppercase tracking-[0.2em] text-[#8f6a67]">{hero.scrollLabel}</p>
          </div>
        </div>
      </section>

      <nav
        aria-label="Section navigation"
        className="sticky top-3 z-10 overflow-x-auto rounded-full border border-stone-300/70 bg-[rgba(255,250,245,0.92)] px-3 py-2 shadow-[0_10px_30px_rgba(78,39,32,0.08)] backdrop-blur"
      >
        <div className="flex min-w-max items-center gap-2">
          {isPastHero ? (
            <a
              aria-label="P&L home"
              className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-[#d6beb5] bg-[rgba(255,255,255,0.76)] font-[Fraunces] text-sm text-[#7b3f45] no-underline"
              href="#top"
            >
              {hero.monogram}
            </a>
          ) : null}
          <ul className="flex min-w-max list-none gap-2 p-0">
          {sections.map((section) => (
            <li key={section.id}>
              <a
                className="inline-flex rounded-full px-3 py-2 text-sm font-medium text-[#5f4c48] no-underline transition hover:bg-[rgba(123,63,69,0.08)] hover:text-[#38211f]"
                href={`#${section.id}`}
              >
                {section.navLabel}
              </a>
            </li>
          ))}
          </ul>
        </div>
      </nav>

      <div className="grid gap-4 lg:grid-cols-2">
        {sections.map((section) => (
          <section
            aria-labelledby={`${section.id}-title`}
            className="rounded-[1.75rem] border border-stone-300/70 bg-[rgba(255,252,248,0.86)] p-6 shadow-[0_14px_40px_rgba(78,39,32,0.06)]"
            id={section.id}
            key={section.id}
          >
            <div className="space-y-4">
              <div>
                <p className="text-xs font-semibold uppercase tracking-[0.24em] text-[#8f6a67]">
                  Shared logistics experience
                </p>
                <h2
                  className="mt-2 font-[Fraunces] text-3xl text-[#38211f]"
                  id={`${section.id}-title`}
                >
                  {section.title}
                </h2>
              </div>
              <p className="text-base leading-7 text-[#5f4c48]">{section.description}</p>
              {section.id === 'schedule' && section.moments ? (
                <div className="space-y-3">
                  {section.moments.map((moment) => {
                    const isOpen = openScheduleMomentId === moment.id

                    return (
                      <article
                        className="rounded-[1.5rem] border border-[#dbc8c0] bg-[rgba(255,255,255,0.72)] px-4 py-4"
                        key={moment.id}
                      >
                        <button
                          aria-controls={`${moment.id}-details`}
                          aria-expanded={isOpen}
                          className="flex w-full items-start justify-between gap-4 rounded-[1rem] text-left"
                          onClick={() => {
                            setOpenScheduleMomentId((current) =>
                              current === moment.id ? null : moment.id,
                            )
                          }}
                          type="button"
                        >
                          <span className="space-y-1">
                            <span className="block text-base font-semibold text-[#38211f]">
                              {moment.title}
                            </span>
                            <span className="block text-sm leading-6 text-[#6e5853]">
                              {moment.summary}
                            </span>
                          </span>
                          <span className="shrink-0 text-sm font-semibold uppercase tracking-[0.2em] text-[#7b3f45]">
                            {isOpen ? 'Close' : 'Open'}
                          </span>
                        </button>
                        {isOpen ? (
                          <p
                            className="mt-3 border-t border-[#eadbd3] pt-3 text-sm leading-6 text-[#5f4c48]"
                            id={`${moment.id}-details`}
                          >
                            {moment.details}
                          </p>
                        ) : null}
                      </article>
                    )
                  })}
                </div>
              ) : (
                <ul className="space-y-2 pl-5 text-sm leading-6 text-[#6e5853] marker:text-[#b87076]">
                  {section.bullets.map((bullet) => (
                    <li key={bullet}>{bullet}</li>
                  ))}
                </ul>
              )}
            </div>
          </section>
        ))}
      </div>
    </main>
  )
}
