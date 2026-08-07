import type { Language } from './invitation'

type GiftCopy = {
  name: string
  details: string
}

export type Gift = {
  id: string
  url: string
  copy: Record<Language, GiftCopy>
}

export const gifts: readonly Gift[] = []

export function assertUniqueGiftIds(registryGifts: readonly Gift[]) {
  const ids = new Set<string>()

  for (const gift of registryGifts) {
    if (!/^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(gift.id)) {
      throw new Error(`Invalid gift ID: ${gift.id}`)
    }

    if (ids.has(gift.id)) {
      throw new Error(`Duplicate gift ID: ${gift.id}`)
    }

    ids.add(gift.id)
  }

  return ids
}

const giftIds = assertUniqueGiftIds(gifts)

export function isGiftId(value: string) {
  return giftIds.has(value)
}

type GiftRegistryCopy = {
  htmlLang: Language
  metaTitle: string
  metaDescription: string
  title: string
  introduction: string
  empty: string
  available: string
  bought: string
  viewGift: string
  markBought: string
  markAvailable: string
  updating: string
  updateError: string
  backToInvitation: string
  switcherLabel: string
}

export const giftRegistryPaths: Record<Language, string> = {
  en: '/gifts',
  hr: '/hr/pokloni',
  ro: '/ro/cadouri',
}

export const giftRegistryCopy: Record<Language, GiftRegistryCopy> = {
  en: {
    htmlLang: 'en',
    metaTitle: 'Patricia & Luka | Gift Registry',
    metaDescription: "Patricia and Luka's wedding gift registry.",
    title: 'Gift Registry',
    introduction:
      'Your presence is the greatest gift. If you would still like to give us something, you can choose a gift here.',
    empty: 'Our gift registry is not ready yet. Please check back soon.',
    available: 'Available',
    bought: 'Already bought',
    viewGift: 'View gift',
    markBought: 'Mark as bought',
    markAvailable: 'Make available',
    updating: 'Updating...',
    updateError: 'The gift could not be updated. Please try again.',
    backToInvitation: 'Back to invitation',
    switcherLabel: 'Choose language',
  },
  hr: {
    htmlLang: 'hr',
    metaTitle: 'Patricia & Luka | Popis poklona',
    metaDescription: 'Popis poklona za vjenčanje Patricije i Luke.',
    title: 'Popis poklona',
    introduction:
      'Vaša prisutnost naš je najljepši dar. Ako nam ipak želite nešto pokloniti, ovdje možete odabrati poklon.',
    empty: 'Popis poklona još nije spreman. Navratite ponovno uskoro.',
    available: 'Dostupno',
    bought: 'Već kupljeno',
    viewGift: 'Pogledaj poklon',
    markBought: 'Označi kao kupljeno',
    markAvailable: 'Označi kao dostupno',
    updating: 'Ažuriranje...',
    updateError: 'Poklon nije moguće ažurirati. Pokušajte ponovno.',
    backToInvitation: 'Natrag na pozivnicu',
    switcherLabel: 'Odaberite jezik',
  },
  ro: {
    htmlLang: 'ro',
    metaTitle: 'Patricia & Luka | Lista de cadouri',
    metaDescription: 'Lista de cadouri pentru nunta Patriciei și a lui Luka.',
    title: 'Lista de cadouri',
    introduction:
      'Prezența voastră este cel mai frumos dar. Dacă totuși doriți să ne oferiți ceva, puteți alege un cadou de aici.',
    empty:
      'Lista noastră de cadouri nu este încă pregătită. Revenim în curând.',
    available: 'Disponibil',
    bought: 'Deja cumpărat',
    viewGift: 'Vezi cadoul',
    markBought: 'Marchează drept cumpărat',
    markAvailable: 'Marchează drept disponibil',
    updating: 'Se actualizează...',
    updateError: 'Cadoul nu a putut fi actualizat. Încercați din nou.',
    backToInvitation: 'Înapoi la invitație',
    switcherLabel: 'Alegeți limba',
  },
}
