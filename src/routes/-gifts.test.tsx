// @vitest-environment jsdom

import {
  cleanup,
  fireEvent,
  render,
  screen,
  waitFor,
  within,
} from '@testing-library/react'
import { afterEach, describe, expect, it, vi } from 'vitest'

import { GiftRegistryPage } from '../components/gift-registry-page'
import {
  assertUniqueGiftIds,
  giftRegistryCopy,
  giftRegistryPaths,
  isGiftId,
} from '../content/gifts'
import type { Gift } from '../content/gifts'
import {
  giftStatusKey,
  readGiftStatusesFromStore,
  setGiftBoughtInStore,
} from '../lib/gift-registry-store'
import type { Language } from '../content/invitation'

const testGift: Gift = {
  id: 'coffee-maker',
  url: 'https://example.com/coffee-maker',
  copy: {
    en: { name: 'Coffee maker', details: 'For slow Sunday mornings.' },
    hr: { name: 'Aparat za kavu', details: 'Za spora nedjeljna jutra.' },
    ro: { name: 'Espressor', details: 'Pentru dimineți liniștite.' },
  },
}

afterEach(() => {
  cleanup()
  vi.unstubAllGlobals()
})

describe('gift registry page', () => {
  it.each([
    ['en', '/gifts'],
    ['hr', '/hr/pokloni'],
    ['ro', '/ro/cadouri'],
  ] satisfies [Language, string][])(
    'renders the localized empty %s registry',
    (language, path) => {
      render(
        <GiftRegistryPage
          initialStatuses={{}}
          language={language}
          registryGifts={[]}
        />,
      )

      expect(
        screen.getByRole('heading', {
          level: 1,
          name: giftRegistryCopy[language].title,
        }),
      ).toBeTruthy()
      expect(screen.getByText(giftRegistryCopy[language].empty)).toBeTruthy()

      const switcher = screen.getByRole('navigation', {
        name: giftRegistryCopy[language].switcherLabel,
      })
      const currentLink = within(switcher).getByRole('link', {
        name: language.toUpperCase(),
      })

      expect(currentLink.getAttribute('href')).toBe(path)
      expect(currentLink.getAttribute('aria-current')).toBe('page')
    },
  )

  it('renders an available gift and marks it as bought', async () => {
    const fetchMock = vi
      .fn()
      .mockResolvedValue(new Response(null, { status: 200 }))
    vi.stubGlobal('fetch', fetchMock)

    render(
      <GiftRegistryPage
        initialStatuses={{}}
        language="en"
        registryGifts={[testGift]}
      />,
    )

    expect(screen.getByRole('heading', { name: 'Coffee maker' })).toBeTruthy()
    expect(screen.getByText('For slow Sunday mornings.')).toBeTruthy()
    expect(
      screen.getByRole('link', { name: /View product/ }).getAttribute('href'),
    ).toBe(testGift.url)

    fireEvent.click(screen.getByRole('button', { name: 'Reserve' }))

    expect(screen.getByText('Reserved')).toBeTruthy()
    await waitFor(() => {
      expect(fetchMock).toHaveBeenCalledWith('/api/gifts/coffee-maker', {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ bought: true }),
      })
      expect(
        screen.getByRole('button', { name: 'Cancel reservation' }),
      ).toBeTruthy()
    })
  })

  it('rolls an optimistic update back when persistence fails', async () => {
    vi.stubGlobal(
      'fetch',
      vi.fn().mockResolvedValue(new Response(null, { status: 500 })),
    )

    render(
      <GiftRegistryPage
        initialStatuses={{}}
        language="en"
        registryGifts={[testGift]}
      />,
    )

    fireEvent.click(screen.getByRole('button', { name: 'Reserve' }))

    await waitFor(() => {
      expect(screen.getByText('Available')).toBeTruthy()
      expect(screen.getByText(giftRegistryCopy.en.updateError)).toBeTruthy()
    })
  })
})

describe('gift registry data and storage', () => {
  it('defines canonical localized paths and rejects unknown gift IDs', () => {
    expect(giftRegistryPaths).toEqual({
      en: '/gifts',
      hr: '/hr/pokloni',
      ro: '/ro/cadouri',
    })
    expect(isGiftId('not-configured')).toBe(false)
  })

  it('rejects duplicate gift IDs', () => {
    expect(() => assertUniqueGiftIds([testGift, testGift])).toThrow(
      'Duplicate gift ID: coffee-maker',
    )
  })

  it.each(['', 'coffee/maker', 'Coffee Maker'])(
    'rejects the invalid gift ID %j',
    (id) => {
      expect(() => assertUniqueGiftIds([{ ...testGift, id }])).toThrow(
        `Invalid gift ID: ${id}`,
      )
    },
  )

  it('reads and writes isolated per-gift status keys', async () => {
    const store = {
      get: vi.fn(async (key: string) =>
        key === 'gift:coffee-maker:bought' ? '1' : null,
      ),
      put: vi.fn(async () => undefined),
      delete: vi.fn(async () => undefined),
    }

    expect(giftStatusKey(testGift.id)).toBe('gift:coffee-maker:bought')
    await expect(readGiftStatusesFromStore(store, [testGift])).resolves.toEqual(
      {
        'coffee-maker': true,
      },
    )

    await setGiftBoughtInStore(store, testGift.id, true)
    expect(store.put).toHaveBeenCalledWith('gift:coffee-maker:bought', '1')

    await setGiftBoughtInStore(store, testGift.id, false)
    expect(store.delete).toHaveBeenCalledWith('gift:coffee-maker:bought')
  })
})
