import { useEffect, useRef, useState } from 'react'

import { civilCeremonyPage } from '../content/civil-ceremony'

const MOBILE_BREAKPOINT = 768

function getSectionLayoutClass(sectionId: string) {
  if (sectionId === 'travel' || sectionId === 'faq') {
    return 'lg:col-span-1'
  }

  return 'lg:col-span-2'
}

function getIsMobileViewport() {
  if (typeof window === 'undefined') {
    return false
  }

  return window.innerWidth < MOBILE_BREAKPOINT
}

export function HomePage() {
  const { hero, sections } = civilCeremonyPage
  const heroRef = useRef<HTMLElement | null>(null)
  const sectionRefs = useRef<Record<string, HTMLElement | null>>({})
  const [isPastHero, setIsPastHero] = useState(false)
  const [activeSectionId, setActiveSectionId] = useState(sections[0]?.id ?? null)
  const [openScheduleMomentId, setOpenScheduleMomentId] = useState<string | null>(null)
  const [openFaqItemId, setOpenFaqItemId] = useState<string | null>(null)
  const [isMobileMapViewport, setIsMobileMapViewport] = useState(getIsMobileViewport)
  const locationSection = sections.find((section) => section.id === 'location')
  const initialFocusedPlaceId = locationSection?.places?.[0]?.id ?? null
  const [focusedPlaceId, setFocusedPlaceId] = useState<string | null>(initialFocusedPlaceId)
  const [isMapExpandedOnMobile, setIsMapExpandedOnMobile] = useState(!getIsMobileViewport())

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

  useEffect(() => {
    const nodes = sections
      .map((section) => sectionRefs.current[section.id])
      .filter((node): node is HTMLElement => Boolean(node))

    if (!nodes.length || typeof IntersectionObserver === 'undefined') {
      return
    }

    const observer = new IntersectionObserver(
      (entries) => {
        const visibleEntries = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio)

        if (!visibleEntries.length) {
          return
        }

        setActiveSectionId(visibleEntries[0]?.target.id ?? sections[0]?.id ?? null)
      },
      {
        threshold: [0.2, 0.35, 0.5, 0.75],
        rootMargin: '-15% 0px -45% 0px',
      },
    )

    nodes.forEach((node) => {
      observer.observe(node)
    })

    return () => {
      observer.disconnect()
    }
  }, [sections])

  useEffect(() => {
    if (typeof window === 'undefined') {
      return
    }

    const updateViewport = () => {
      const nextIsMobile = getIsMobileViewport()

      setIsMobileMapViewport(nextIsMobile)
      setIsMapExpandedOnMobile((current) => (nextIsMobile ? current : true))
    }

    updateViewport()
    window.addEventListener('resize', updateViewport)

    return () => {
      window.removeEventListener('resize', updateViewport)
    }
  }, [])

  const focusedPlace = locationSection?.places?.find((place) => place.id === focusedPlaceId)
  const shouldShowSharedMap = !isMobileMapViewport || isMapExpandedOnMobile

  const focusPlaceOnMap = (placeId: string) => {
    setFocusedPlaceId(placeId)
    setIsMapExpandedOnMobile(true)
  }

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
                aria-current={activeSectionId === section.id ? 'true' : undefined}
                className={`inline-flex rounded-full px-3 py-2 text-sm font-medium no-underline transition ${
                  activeSectionId === section.id
                    ? 'bg-[#7b3f45] text-[#fff7f2] shadow-[0_10px_20px_rgba(123,63,69,0.18)]'
                    : 'text-[#5f4c48] hover:bg-[rgba(123,63,69,0.08)] hover:text-[#38211f]'
                }`}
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
            className={`rounded-[1.75rem] border border-stone-300/70 bg-[rgba(255,252,248,0.86)] p-6 shadow-[0_14px_40px_rgba(78,39,32,0.06)] ${getSectionLayoutClass(section.id)}`}
            id={section.id}
            key={section.id}
            ref={(node) => {
              sectionRefs.current[section.id] = node
            }}
          >
            <div className="space-y-4">
              <div className="h-px w-16 bg-[linear-gradient(90deg,rgba(123,63,69,0.75),rgba(123,63,69,0))]" />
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
              ) : section.id === 'location' && section.places && section.map ? (
                <div className="space-y-4">
                  <div className="grid gap-4 xl:grid-cols-[minmax(0,1.05fr)_minmax(0,0.95fr)]">
                    <div className="space-y-3">
                      {section.places.map((place) => {
                        const isFocused = focusedPlaceId === place.id

                        return (
                          <article
                            className="rounded-[1.5rem] border border-[#dbc8c0] bg-[rgba(255,255,255,0.72)] p-4"
                            key={place.id}
                          >
                            <div className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
                              <div className="space-y-2">
                                <h3 className="text-xs font-semibold uppercase tracking-[0.22em] text-[#8f6a67]">
                                  {place.label}
                                </h3>
                                <p className="font-[Fraunces] text-2xl text-[#38211f]">{place.name}</p>
                                <p className="text-sm font-medium text-[#6e5853]">{place.address}</p>
                                <p className="text-sm leading-6 text-[#5f4c48]">{place.summary}</p>
                              </div>
                              <button
                                className="inline-flex shrink-0 items-center rounded-full border border-[#b87076] px-4 py-2 text-sm font-semibold text-[#7b3f45] transition hover:bg-[rgba(123,63,69,0.08)]"
                                onClick={() => {
                                  focusPlaceOnMap(place.id)
                                }}
                                type="button"
                              >
                                {`View ${place.label} on map`}
                              </button>
                            </div>

                            <div className="mt-4 rounded-[1.25rem] border border-[#eadbd3] bg-[rgba(255,249,245,0.88)] p-4">
                              <p className="text-xs font-semibold uppercase tracking-[0.22em] text-[#8f6a67]">
                                Logistics Points
                              </p>
                              <ul className="mt-3 space-y-3 pl-5 text-sm leading-6 text-[#5f4c48] marker:text-[#b87076]">
                                {place.logisticsPoints.map((point) => (
                                  <li key={point.title}>
                                    <span className="font-semibold text-[#38211f]">{point.title}</span>
                                    {`: ${point.details}`}
                                  </li>
                                ))}
                              </ul>
                            </div>

                            {isFocused ? (
                              <p className="mt-3 text-xs font-semibold uppercase tracking-[0.18em] text-[#7b3f45]">
                                Current map focus
                              </p>
                            ) : null}
                          </article>
                        )
                      })}
                    </div>

                    {shouldShowSharedMap ? (
                      <section
                        aria-label="Shared map"
                        className="rounded-[1.5rem] border border-[#dbc8c0] bg-[rgba(255,255,255,0.76)] p-4"
                      >
                        <p className="text-xs font-semibold uppercase tracking-[0.22em] text-[#8f6a67]">
                          Shared map
                        </p>
                        <p className="mt-2 font-[Fraunces] text-2xl text-[#38211f]">
                          {`Focused on ${focusedPlace?.label ?? 'Ceremony Place'}`}
                        </p>
                        <p className="mt-2 text-sm leading-6 text-[#5f4c48]">{section.map.caption}</p>
                        <div className="mt-4 overflow-hidden rounded-[1.25rem] border border-[#eadbd3] bg-[#f7efe9]">
                          <iframe
                            className="h-72 w-full border-0"
                            loading="lazy"
                            src={section.map.embedUrl}
                            title="Shared map embed"
                          />
                        </div>
                        <p className="mt-3 text-sm leading-6 text-[#6e5853]">
                          Main venues stay primary in the list above, while parking and meeting points remain supporting logistics points.
                        </p>
                      </section>
                    ) : (
                      <div className="rounded-[1.5rem] border border-dashed border-[#d6beb5] bg-[rgba(255,249,245,0.65)] p-4 text-sm leading-6 text-[#6e5853]">
                        Tap a place to expand the shared map on mobile.
                      </div>
                    )}
                  </div>
                </div>
              ) : section.id === 'faq' && section.faqItems ? (
                <div className="space-y-3">
                  {section.faqItems.map((item) => {
                    const isOpen = openFaqItemId === item.id

                    return (
                      <article
                        className="rounded-[1.5rem] border border-[#dbc8c0] bg-[rgba(255,255,255,0.72)] px-4 py-4"
                        key={item.id}
                      >
                        <button
                          aria-controls={`${item.id}-answer`}
                          aria-expanded={isOpen}
                          className="flex w-full items-start justify-between gap-4 rounded-[1rem] text-left"
                          onClick={() => {
                            setOpenFaqItemId((current) => (current === item.id ? null : item.id))
                          }}
                          type="button"
                        >
                          <span className="block text-base font-semibold text-[#38211f]">
                            {item.question}
                          </span>
                          <span className="shrink-0 text-sm font-semibold uppercase tracking-[0.2em] text-[#7b3f45]">
                            {isOpen ? 'Close' : 'Open'}
                          </span>
                        </button>
                        {isOpen ? (
                          <p
                            className="mt-3 border-t border-[#eadbd3] pt-3 text-sm leading-6 text-[#5f4c48]"
                            id={`${item.id}-answer`}
                          >
                            {item.answer}
                          </p>
                        ) : null}
                      </article>
                    )
                  })}
                </div>
              ) : section.id === 'contact' && section.contacts ? (
                <div className="grid gap-4 md:grid-cols-2">
                  {section.contacts.map((contact) => (
                    <article
                      className="rounded-[1.5rem] border border-[#dbc8c0] bg-[rgba(255,255,255,0.74)] p-5 shadow-[inset_0_1px_0_rgba(255,255,255,0.7)]"
                      key={contact.id}
                    >
                      <div className="flex items-start gap-4">
                        <div
                          aria-label={contact.portraitLabel}
                          className="flex h-16 w-16 shrink-0 items-center justify-center rounded-full border border-[#d6beb5] bg-[radial-gradient(circle_at_top,rgba(255,255,255,0.92),rgba(226,195,186,0.95)_55%,rgba(123,63,69,0.88))] font-[Fraunces] text-lg text-[#fff7f2] shadow-[0_10px_24px_rgba(78,39,32,0.12)]"
                          role="img"
                        >
                          {contact.name.slice(0, 1)}
                        </div>
                        <div className="space-y-2">
                          <p className="text-xs font-semibold uppercase tracking-[0.22em] text-[#8f6a67]">
                            Contact Person
                          </p>
                          <h3 className="font-[Fraunces] text-2xl text-[#38211f]">{contact.name}</h3>
                          <p className="text-sm font-medium text-[#6e5853]">{contact.role}</p>
                        </div>
                      </div>

                      <p className="mt-4 text-base font-semibold text-[#38211f]">{contact.phoneDisplay}</p>
                      <p className="mt-2 text-sm leading-6 text-[#5f4c48]">{contact.note}</p>

                      <div className="mt-4 flex flex-wrap gap-2">
                        <a
                          className="inline-flex rounded-full border border-[#b87076] bg-[#7b3f45] px-4 py-2 text-sm font-semibold text-[#fff7f2] no-underline transition hover:bg-[#67343a]"
                          href={`tel:${contact.phoneHref}`}
                        >
                          {`Call ${contact.name}`}
                        </a>
                        <a
                          className="inline-flex rounded-full border border-[#d6beb5] bg-[rgba(255,249,245,0.9)] px-4 py-2 text-sm font-semibold text-[#7b3f45] no-underline transition hover:bg-[rgba(123,63,69,0.08)]"
                          href={`sms:${contact.phoneHref}`}
                        >
                          {`Message ${contact.name}`}
                        </a>
                        <a
                          className="inline-flex rounded-full border border-[#d6beb5] bg-[rgba(255,249,245,0.9)] px-4 py-2 text-sm font-semibold text-[#7b3f45] no-underline transition hover:bg-[rgba(123,63,69,0.08)]"
                          href={`https://wa.me/${contact.phoneHref.replace(/\+/g, '')}`}
                        >
                          {`WhatsApp ${contact.name}`}
                        </a>
                      </div>
                    </article>
                  ))}
                </div>
              ) : section.id === 'travel' && section.guidance ? (
                <div className="space-y-4">
                  <ul className="space-y-3 pl-5 text-sm leading-6 text-[#5f4c48] marker:text-[#b87076]">
                    {section.guidance.map((item) => (
                      <li key={item}>{item}</li>
                    ))}
                  </ul>
                  {section.note ? (
                    <p className="rounded-[1.25rem] border border-[#dbc8c0] bg-[rgba(255,249,245,0.88)] px-4 py-3 text-sm leading-6 text-[#6e5853]">
                      {section.note}
                    </p>
                  ) : null}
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
