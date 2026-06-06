import { civilCeremonyPage } from '../content/civil-ceremony'

export function HomePage() {
  const { hero, sections } = civilCeremonyPage

  return (
    <main className="mx-auto flex min-h-screen w-full max-w-6xl flex-col gap-6 px-4 py-6 sm:px-6 lg:px-8">
      <section
        aria-labelledby="hero-title"
        className="overflow-hidden rounded-[2rem] border border-stone-300/70 bg-[rgba(255,250,245,0.88)] px-6 py-8 shadow-[0_24px_80px_rgba(78,39,32,0.08)] backdrop-blur sm:px-8 sm:py-10 lg:px-12 lg:py-14"
        id="top"
      >
        <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <div className="max-w-3xl space-y-4">
            <p className="text-sm font-semibold uppercase tracking-[0.32em] text-[#7b3f45]">
              {hero.eyebrow}
            </p>
            <div className="space-y-3">
              <h1
                className="font-[Fraunces] text-5xl leading-none text-[#38211f] sm:text-6xl"
                id="hero-title"
              >
                {hero.title}
              </h1>
              <p className="max-w-2xl text-base leading-7 text-[#5f4c48] sm:text-lg">
                {hero.welcome}
              </p>
            </div>
          </div>

          <div className="grid gap-3 rounded-[1.5rem] border border-[#d9c5bb] bg-[rgba(255,255,255,0.72)] p-4 text-sm text-[#4f3d39] shadow-[inset_0_1px_0_rgba(255,255,255,0.7)] sm:min-w-72">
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
          </div>
        </div>
      </section>

      <nav
        aria-label="Section navigation"
        className="sticky top-3 z-10 overflow-x-auto rounded-full border border-stone-300/70 bg-[rgba(255,250,245,0.92)] px-3 py-2 shadow-[0_10px_30px_rgba(78,39,32,0.08)] backdrop-blur"
      >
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
              <ul className="space-y-2 pl-5 text-sm leading-6 text-[#6e5853] marker:text-[#b87076]">
                {section.bullets.map((bullet) => (
                  <li key={bullet}>{bullet}</li>
                ))}
              </ul>
            </div>
          </section>
        ))}
      </div>
    </main>
  )
}
