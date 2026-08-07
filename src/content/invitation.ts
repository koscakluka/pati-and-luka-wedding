export const languages = ['en', 'hr', 'ro'] as const

export type Language = (typeof languages)[number]

export function isLanguage(value: string): value is Language {
  return languages.includes(value as Language)
}

export function parseLanguage(
  value: string | undefined,
): Language | undefined | false {
  if (value === undefined) {
    return undefined
  }

  return isLanguage(value) ? value : false
}

type InvitationCopy = {
  htmlLang: Language
  languageName: string
  switcherLabel: string
  metaTitle: string
  metaDescription: string
  invitation: string
  ceremonyTitle: string
  names: string
  date: string
  ceremonyVenue: string
  ceremonyAddress: string
  ceremonyTime: string
  celebration: string
  receptionTime: string
  receptionVenue: string
  receptionAddress: string
  receptionTown: string
  closing: string
  giftListLink: string
}

export const invitationCopy: Record<Language, InvitationCopy> = {
  en: {
    htmlLang: 'en',
    languageName: 'English',
    switcherLabel: 'Choose language',
    metaTitle: 'Patricia & Luka | Civil Ceremony',
    metaDescription:
      'Invitation to Patricia and Luka’s civil wedding on 13 August 2026 in Sibiu.',
    invitation: 'We invite you to join us for our',
    ceremonyTitle: 'Civil Ceremony',
    names: 'Patricia & Luka',
    date: '13 August 2026',
    ceremonyVenue: 'at the Marriage License Bureau',
    ceremonyAddress: 'Piața Mică 22, Sibiu',
    ceremonyTime: 'at 13:15',
    celebration:
      'After the ceremony, we will celebrate this special moment together',
    receptionTime: 'from 15:00',
    receptionVenue: 'at Pensiunea Grosspold',
    receptionAddress: 'Strada Gării no. 366',
    receptionTown: 'Apoldu de Sus',
    closing: 'We cannot wait to celebrate with you!',
    giftListLink: 'View our gift list',
  },
  hr: {
    htmlLang: 'hr',
    languageName: 'Hrvatski',
    switcherLabel: 'Odaberite jezik',
    metaTitle: 'Patricia & Luka | Vjenčanje',
    metaDescription:
      'Pozivnica za vjenčanje Patricije i Luke 13. kolovoza 2026. u Sibiuu.',
    invitation: 'Pozivamo vas da nam se pridružite na našem',
    ceremonyTitle: 'Vjenčanju',
    names: 'Patricia & Luka',
    date: '13. kolovoza 2026.',
    ceremonyVenue: 'u Matičnom uredu',
    ceremonyAddress: 'Piața Mică 22, Sibiu',
    ceremonyTime: 'u 13:15',
    celebration:
      'Nakon ceremonije zajedno ćemo proslaviti ovaj poseban trenutak',
    receptionTime: 's početkom u 15:00',
    receptionVenue: 'u Pansionu Grosspold',
    receptionAddress: 'Strada Gării br. 366',
    receptionTown: 'Apoldu de Sus',
    closing: 'Radujemo se vašem dolasku!',
    giftListLink: 'Pogledajte naš popis poklona',
  },
  ro: {
    htmlLang: 'ro',
    languageName: 'Română',
    switcherLabel: 'Alegeți limba',
    metaTitle: 'Patricia & Luka | Cununia civilă',
    metaDescription:
      'Invitație la cununia civilă a Patriciei și a lui Luka, pe 13 august 2026, în Sibiu.',
    invitation: 'Vă invităm să ne fiți alături la',
    ceremonyTitle: 'Cununia civilă',
    names: 'Patricia & Luka',
    date: '13 august 2026',
    ceremonyVenue: 'la Casa Căsătoriilor',
    ceremonyAddress: 'Piața Mică 22, Sibiu',
    ceremonyTime: 'la 13:15',
    celebration: 'După ceremonie vom sărbători momentul',
    receptionTime: 'începând cu ora 15:00',
    receptionVenue: 'la Pensiunea Grosspold',
    receptionAddress: 'Strada Gării nr. 366',
    receptionTown: 'Apoldu de Sus',
    closing: 'Vă așteptăm cu drag!',
    giftListLink: 'Vedeți lista noastră de cadouri',
  },
}
