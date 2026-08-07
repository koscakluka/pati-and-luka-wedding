// @vitest-environment jsdom

import { cleanup, render, screen, within } from '@testing-library/react'
import { afterEach, describe, expect, it } from 'vitest'

import { HomePage } from '../components/home-page'
import { invitationCopy, parseLanguage } from '../content/invitation'
import type { Language } from '../content/invitation'

afterEach(cleanup)

describe('multilingual invitation', () => {
  it('renders the complete English invitation and event details', () => {
    render(<HomePage language="en" />)

    expect(
      screen.getByRole('heading', {
        name: invitationCopy.en.ceremonyTitle,
        level: 1,
      }),
    ).toBeTruthy()
    expect(screen.getByText('Patricia & Luka')).toBeTruthy()
    expect(screen.getByText('13 August 2026')).toBeTruthy()
    expect(screen.getByText(invitationCopy.en.ceremonyVenue)).toBeTruthy()
    expect(screen.getByText('Piața Mică 22, Sibiu')).toBeTruthy()
    expect(screen.getByText('at 13:15')).toBeTruthy()
    expect(screen.getByText('from 15:00')).toBeTruthy()
    expect(screen.getByText('at Pensiunea Grosspold')).toBeTruthy()
    expect(screen.getByText('Strada Gării no. 366')).toBeTruthy()
    expect(screen.getByText('Apoldu de Sus')).toBeTruthy()
    expect(
      screen.getByText('We cannot wait to celebrate with you!'),
    ).toBeTruthy()
  })

  it.each([
    ['en', invitationCopy.en.ceremonyTitle, 'We invite you to join us for our'],
    [
      'hr',
      invitationCopy.hr.ceremonyTitle,
      'Pozivamo vas da nam se pridružite na našem',
    ],
    ['ro', 'Cununia civilă', 'Vă invităm să ne fiți alături la'],
  ] satisfies [Language, string, string][])(
    'renders %s invitation copy',
    (language, title, lead) => {
      render(<HomePage language={language} />)

      expect(
        screen.getByRole('heading', { name: title, level: 1 }),
      ).toBeTruthy()
      expect(screen.getByText(lead)).toBeTruthy()
      expect(screen.getByText(invitationCopy[language].closing)).toBeTruthy()
    },
  )

  it.each([
    ['en', '13 August 2026', 'at 13:15', 'from 15:00'],
    ['hr', '13. kolovoza 2026.', 'u 13:15', 's početkom u 15:00'],
    ['ro', '13 august 2026', 'la 13:15', 'începând cu ora 15:00'],
  ] satisfies [Language, string, string, string][])(
    'localizes %s date and time wording',
    (language, date, ceremonyTime, receptionTime) => {
      render(<HomePage language={language} />)

      expect(screen.getByText(date)).toBeTruthy()
      expect(screen.getByText(ceremonyTime)).toBeTruthy()
      expect(screen.getByText(receptionTime)).toBeTruthy()
    },
  )

  it('offers all language routes and identifies the current language', () => {
    render(<HomePage language="hr" />)

    const switcher = screen.getByRole('navigation', { name: 'Odaberite jezik' })
    const english = within(switcher).getByRole('link', { name: 'EN' })
    const croatian = within(switcher).getByRole('link', { name: 'HR' })
    const romanian = within(switcher).getByRole('link', { name: 'RO' })

    expect(english.getAttribute('href')).toMatch(/\/$/)
    expect(english.getAttribute('href')).not.toMatch(/\/en\/?$/)
    expect(croatian.getAttribute('href')).toMatch(/\/hr$/)
    expect(romanian.getAttribute('href')).toMatch(/\/ro$/)
    expect(croatian.getAttribute('aria-current')).toBe('page')
    expect(english.getAttribute('aria-current')).toBeNull()
    expect(romanian.getAttribute('aria-current')).toBeNull()
  })

  it.each([
    ['en', 'View our gift list', '/gifts'],
    ['hr', 'Pogledajte naš popis poklona', '/hr/pokloni'],
    ['ro', 'Vedeți lista noastră de cadouri', '/ro/cadouri'],
  ] satisfies [Language, string, string][])(
    'links the %s invitation to its localized gift list',
    (language, label, href) => {
      render(<HomePage language={language} />)

      expect(
        screen.getByRole('link', { name: label }).getAttribute('href'),
      ).toBe(href)
    },
  )

  it('renders the two-color orchid illustration from one asset', () => {
    const { container } = render(<HomePage language="en" />)
    const artwork = container.querySelector('.orchid-illustration')

    expect(artwork?.getAttribute('style')).toBe(
      '--orchid-image: url(/orchid.svg);',
    )
    expect(artwork?.querySelectorAll('.orchid-layer')).toHaveLength(2)
    expect(artwork?.querySelector('.orchid-burgundy')).not.toBeNull()
    expect(artwork?.querySelector('.orchid-gold')).not.toBeNull()
  })

  it('accepts only supported language path values', () => {
    expect(parseLanguage(undefined)).toBeUndefined()
    expect(parseLanguage('en')).toBe('en')
    expect(parseLanguage('hr')).toBe('hr')
    expect(parseLanguage('ro')).toBe('ro')
    expect(parseLanguage('fr')).toBe(false)
    expect(parseLanguage('')).toBe(false)
  })
})
