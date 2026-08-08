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

export const gifts: readonly Gift[] = [
  {
    id: 'cast-iron-pan',
    url: 'https://www.emag.ro/tigaie-petromax-din-fonta-cu-un-maner-30-cm-fp30-t/pd/D96T68BBM/?ref=fam#30-cm',
    copy: {
      en: {
        name: 'Cast Iron Pan',
        details: '',
      },
      hr: {
        name: 'Tava od lijevanog željeza',
        details: '',
      },
      ro: {
        name: 'Tigaie din fontă',
        details: '',
      },
    },
  },
  {
    id: 'coffee-grinder',
    url: 'https://www.cafelepremiate.ro/rasnita-pentru-filtru-fellow-ode-neagra',
    copy: {
      en: {
        name: 'Fellow Ode Coffee Grinder',
        details: '',
      },
      hr: {
        name: 'Mlinac za kavu Fellow Ode',
        details: '',
      },
      ro: {
        name: 'Râșniță de cafea Fellow Ode',
        details: '',
      },
    },
  },
  {
    id: 'vacuum-coffee-container',
    url: 'https://koffiekenner.com/en/products/fellow-electric-atmos-0-7l-vacuum-coffee-container?variant=52513668825421&country=RO&currency=RON',
    copy: {
      en: {
        name: 'Fellow Atmos Coffee Container',
        details: '',
      },
      hr: {
        name: 'Vakuumska posuda za kavu Fellow Atmos',
        details: '',
      },
      ro: {
        name: 'Recipient vidat pentru cafea Fellow Atmos',
        details: '',
      },
    },
  },
  {
    id: 'cosori-air-fryer',
    url: 'https://www.emag.ro/friteuza-cu-aer-cald-cosori-turbo-tower-pro-smart-2630-w-6-5-l-si-4-3-l-temperatura-30-230-c-7-programe-presetate-cosuri-cu-invelis-ceramic-negru-caf-dc123s-deur/pd/DF8P0K3BM/',
    copy: {
      en: {
        name: 'COSORI Turbo Tower Pro Smart Air Fryer',
        details: '',
      },
      hr: {
        name: 'COSORI Turbo Tower Pro Smart friteza na vrući zrak',
        details: '',
      },
      ro: {
        name: 'Friteuză cu aer cald COSORI Turbo Tower Pro Smart',
        details: '',
      },
    },
  },
  {
    id: 'sodastream-art',
    url: 'https://www.kitchenshop.eu/ro/aparat-sifon-art-black-sodastream',
    copy: {
      en: {
        name: 'SodaStream ART',
        details: '',
      },
      hr: {
        name: 'SodaStream ART',
        details: '',
      },
      ro: {
        name: 'SodaStream ART',
        details: '',
      },
    },
  },
  {
    id: 'dyson-vacuum-cleaner',
    url: 'https://www.emag.ro/aspirator-vertical-fara-fir-dyson-gen5-detect-absolute-autonomie-70-de-minute-putere-aspirare-280-aw-752-w-0-77-l-albastru-de-prusia-cupru-intens-447002-01/pd/D5FGNNYBM/?utm_campaign=share_product&utm_source=mobile_dynamic_share&utm_medium=android',
    copy: {
      en: {
        name: 'Dyson Vacuum Cleaner',
        details: '',
      },
      hr: {
        name: 'Bežični usisavač Dyson',
        details: '',
      },
      ro: {
        name: 'Aspirator vertical fără fir Dyson',
        details: '',
      },
    },
  },
]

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
    metaTitle: 'Patricia & Luka | Gift List',
    metaDescription: "Patricia and Luka's wedding gift list.",
    title: 'Gift List',
    introduction:
      'Your presence is the greatest gift to us. If you would like to give us something, we have put together a small list below. Please reserve a gift so other guests know it has been chosen.',
    empty: 'Our gift list is not ready yet. Please check back soon.',
    available: 'Available',
    bought: 'Reserved',
    viewGift: 'View product',
    markBought: 'Reserve',
    markAvailable: 'Cancel reservation',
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
      'Vaša prisutnost naš je najljepši dar. Ako nam ipak želite nešto pokloniti, pripremili smo mali popis u nastavku. Rezervirajte poklon kako bi ostali gosti znali da je odabran.',
    empty: 'Popis poklona još nije spreman. Navratite ponovno uskoro.',
    available: 'Dostupno',
    bought: 'Rezervirano',
    viewGift: 'Pogledaj proizvod',
    markBought: 'Rezerviraj',
    markAvailable: 'Otkaži rezervaciju',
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
      'Prezența voastră este cel mai frumos dar pentru noi. Dacă totuși doriți să ne oferiți ceva, am pregătit o scurtă listă mai jos. Vă rugăm să rezervați un cadou, pentru ca ceilalți invitați să știe că a fost ales.',
    empty:
      'Lista noastră de cadouri nu este încă pregătită. Reveniți în curând.',
    available: 'Disponibil',
    bought: 'Rezervat',
    viewGift: 'Vezi produsul',
    markBought: 'Rezervă',
    markAvailable: 'Anulează rezervarea',
    updating: 'Se actualizează...',
    updateError: 'Cadoul nu a putut fi actualizat. Încercați din nou.',
    backToInvitation: 'Înapoi la invitație',
    switcherLabel: 'Alegeți limba',
  },
}
