export type CeremonySection = {
  id: string
  navLabel: string
  title: string
  description: string
  bullets: string[]
  moments?: readonly ScheduleMoment[]
  places?: readonly VenuePlace[]
  faqItems?: readonly FaqItem[]
  contacts?: readonly ContactPerson[]
  guidance?: readonly string[]
  note?: string
  map?: SharedMap
}

export type ScheduleMoment = {
  id: string
  title: string
  summary: string
  details: string
}

export type LogisticsPoint = {
  title: string
  details: string
}

export type VenuePlace = {
  id: string
  label: string
  name: string
  address: string
  summary: string
  logisticsPoints: readonly LogisticsPoint[]
}

export type SharedMap = {
  embedUrl: string
  caption: string
}

export type FaqItem = {
  id: string
  question: string
  answer: string
}

export type ContactPerson = {
  id: string
  name: string
  role: string
  phoneDisplay: string
  phoneHref: string
  portraitLabel: string
  note: string
}

export const civilCeremonyPage = {
  hero: {
    eyebrow: 'Civil Ceremony',
    monogram: 'P&L',
    title: 'Pati & Luka',
    date: 'Thursday, 13 August 2026',
    place: 'Sibenik, Croatia',
    welcome: 'We cannot wait to welcome you and share one warm, easy guide for the day.',
    jumpLabel: 'Jump to guest flow',
    scrollLabel: 'Scroll for the day at a glance',
  },
  sections: [
    {
      id: 'schedule',
      navLabel: 'Schedule',
      title: 'Guest Flow',
      description:
        'A broad view of the day comes first: arrival, the civil ceremony, a short transition, and a relaxed celebration afterward.',
      bullets: [
        'Arrival and settling in before the ceremony begins.',
        'Civil ceremony first, then an easy transition into the rest of the gathering.',
      ],
      moments: [
        {
          id: 'arrival',
          title: 'Arriving in Sibenik',
          summary: 'A calm arrival window before everyone gathers for the vows.',
          details:
            'Use this window to arrive, settle in, and find your bearings before the civil ceremony starts.',
        },
        {
          id: 'ceremony',
          title: 'Civil ceremony',
          summary: 'The formal moment of the day stays at the center of the guest flow.',
          details:
            'Expect a focused ceremony first, with enough context around it that guests can move through the day without guesswork.',
        },
        {
          id: 'celebration',
          title: 'Toast and lingering celebrations',
          summary: 'The day opens back up into an easy celebration after the vows.',
          details:
            'After the ceremony, guests can ease into the next venue, share a toast, and stay for a relaxed stretch together.',
        },
      ],
    },
    {
      id: 'location',
      navLabel: 'Location',
      title: 'Places & Map',
      description:
        'The ceremony place comes first, the party place follows, and the supporting logistics points stay nested under the main destinations.',
      bullets: [],
      places: [
        {
          id: 'ceremony-place',
          label: 'Ceremony Place',
          name: 'Sibenik City Hall',
          address: 'Trg Republike Hrvatske 1, Sibenik',
          summary: 'This is where the civil ceremony happens and where the day formally begins.',
          logisticsPoints: [
            {
              title: 'Guest parking near the waterfront',
              details: 'A short walk uphill keeps arrival simple without driving into the tightest old-town lanes.',
            },
            {
              title: 'Meeting point for guests who want to walk together',
              details: 'Gather by the seafront fountain if you want an easy shared walk toward the ceremony entrance.',
            },
          ],
        },
        {
          id: 'party-place',
          label: 'Party Place',
          name: 'Garden Terrace at Pelegrini',
          address: 'Jurja Dalmatinca 1, Sibenik',
          summary: 'After the vows, everyone drifts here for a toast, lingering conversation, and an easy celebration.',
          logisticsPoints: [
            {
              title: 'Closest drop-off point',
              details: 'Drivers can use the cathedral-side approach, then continue out once guests are set down.',
            },
          ],
        },
      ],
      map: {
        embedUrl: 'https://www.openstreetmap.org/export/embed.html?bbox=15.884%2C43.731%2C15.896%2C43.739&layer=mapnik',
        caption: 'One shared map keeps both main venues and supporting logistics points in a single local view.',
      },
    },
    {
      id: 'travel',
      navLabel: 'Travel',
      title: 'Travel & Parking',
      description:
        'Practical local guidance stays short: how to arrive, where to leave the car, and how to move between the relevant places without stress.',
      bullets: [],
      guidance: [
        'Arrive into the old town side first, then switch to walking for the final stretch whenever possible.',
        'Use the waterfront parking area for the easiest first stop, especially if you want a simple walk to the Ceremony Place.',
        'Between the main venues, the transition is short enough to feel easy, so flat shoes and a little extra time help more than re-parking.',
      ],
      note:
        'More guidance for guests coming from abroad will follow in a later update, but we already want you to know that help is planned.',
    },
    {
      id: 'faq',
      navLabel: 'FAQ',
      title: 'FAQ',
      description:
        'Questions and answers will stay in one warm, compact section so guests can scan for logistics and social expectations quickly.',
      bullets: [],
      faqItems: [
        {
          id: 'attire',
          question: 'What should we wear?',
          answer:
            'Dress for a summer civil ceremony: light, polished, and comfortable enough for a little walking between moments.',
        },
        {
          id: 'children',
          question: 'Can we bring children?',
          answer:
            'Yes, absolutely. We want the day to feel easy for families, so please do what helps everyone enjoy it.',
        },
        {
          id: 'photos',
          question: 'Should we take photos during the vows?',
          answer:
            'We would love phones tucked away during the ceremony itself, then very happily back out once the formal moment ends.',
        },
      ],
    },
    {
      id: 'contact',
      navLabel: 'Contact',
      title: 'Contact',
      description:
        'If anything feels unclear on the day, reach out to either of us — whichever is easiest in the moment.',
      bullets: [],
      contacts: [
        {
          id: 'pati',
          name: 'Pati',
          role: 'Guest questions, timing, and calm reassurance',
          phoneDisplay: '+385 91 234 5678',
          phoneHref: '+385912345678',
          portraitLabel: 'Portrait of Pati',
          note: 'Best for gentle logistics nudges, arrival questions, and anything that needs a warm quick answer.',
        },
        {
          id: 'luka',
          name: 'Luka',
          role: 'Routes, parking, and practical last-minute help',
          phoneDisplay: '+385 98 765 4321',
          phoneHref: '+385987654321',
          portraitLabel: 'Portrait of Luka',
          note: 'Best for directions, moving between places, or if you need a practical fix while already on the way.',
        },
      ],
    },
  ] satisfies CeremonySection[],
} as const
