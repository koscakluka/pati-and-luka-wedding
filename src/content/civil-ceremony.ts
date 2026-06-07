export type CeremonySection = {
  id: string
  navLabel: string
  title: string
  description: string
  bullets: string[]
  moments?: readonly ScheduleMoment[]
}

export type ScheduleMoment = {
  id: string
  title: string
  summary: string
  details: string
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
        'The ceremony place and the party place will live here together, with one shared view of the day across both destinations.',
      bullets: [
        'Ceremony place comes first to match the flow of the day.',
        'Shared map support will expand in later slices.',
      ],
    },
    {
      id: 'travel',
      navLabel: 'Travel',
      title: 'Travel & Parking',
      description:
        'This first draft already reserves space for practical local arrival guidance, parking notes, and simple movement between venues.',
      bullets: [
        'Keep local instructions concise and guest-friendly.',
        'Leave deeper international travel guidance for a later slice.',
      ],
    },
    {
      id: 'faq',
      navLabel: 'FAQ',
      title: 'FAQ',
      description:
        'Questions and answers will stay in one warm, compact section so guests can scan for logistics and social expectations quickly.',
      bullets: [
        'Short answers first, longer explanations only when they help.',
        'This slice proves the section landmark and content contract exist.',
      ],
    },
    {
      id: 'contact',
      navLabel: 'Contact',
      title: 'Contact',
      description:
        'Both of us will appear here as equal primary contacts with direct actions once the dedicated contact slice lands.',
      bullets: [
        'Phone, message, and WhatsApp actions are planned next.',
        'The section closes the page with a warm host-guide tone.',
      ],
    },
  ] satisfies CeremonySection[],
} as const
