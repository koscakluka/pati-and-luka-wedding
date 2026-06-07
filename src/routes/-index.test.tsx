// @vitest-environment jsdom

import { act, cleanup, fireEvent, render, screen, within } from '@testing-library/react'
import { afterEach, describe, expect, it } from 'vitest'

import { HomePage } from '../components/home-page'

const intersectionObservers: MockIntersectionObserver[] = []

function setViewportWidth(width: number) {
  Object.defineProperty(window, 'innerWidth', {
    configurable: true,
    value: width,
    writable: true,
  })
}

class MockIntersectionObserver implements IntersectionObserver {
  readonly root = null
  readonly rootMargin = ''
  readonly scrollMargin = ''
  readonly thresholds = [0]
  readonly observedTargets = new Set<Element>()
  readonly callback: IntersectionObserverCallback

  constructor(callback: IntersectionObserverCallback) {
    this.callback = callback
    intersectionObservers.push(this)
  }

  disconnect() {}
  observe(target: Element) {
    this.observedTargets.add(target)
  }
  takeRecords(): IntersectionObserverEntry[] {
    return []
  }
  unobserve(target: Element) {
    this.observedTargets.delete(target)
  }
}

globalThis.IntersectionObserver = MockIntersectionObserver

function triggerIntersection(target: Element, isIntersecting: boolean, intersectionRatio = 1) {
  const observer = intersectionObservers.find((instance) => instance.observedTargets.has(target))

  if (!observer) {
    throw new Error(`No IntersectionObserver registered for target ${(target as HTMLElement).id}`)
  }

  act(() => {
    observer.callback(
      [
        {
          boundingClientRect: {} as DOMRectReadOnly,
          intersectionRatio,
          intersectionRect: {} as DOMRectReadOnly,
          isIntersecting,
          rootBounds: null,
          target,
          time: 0,
        } as IntersectionObserverEntry,
      ],
      observer,
    )
  })
}

afterEach(() => {
  cleanup()
  intersectionObservers.length = 0
  setViewportWidth(1280)
})

describe('home route', () => {
  it('renders hero details, sticky nav targets, and compact brand mark after the hero', () => {
    render(<HomePage />)

    expect(
      screen.getByRole('heading', { name: 'Pati & Luka', level: 1 }),
    ).toBeTruthy()
    expect(screen.getByText('Civil Ceremony')).toBeTruthy()
    expect(screen.getByText('Thursday, 13 August 2026')).toBeTruthy()
    expect(screen.getByText('Sibenik, Croatia')).toBeTruthy()
    expect(screen.getByText(/We cannot wait to welcome you/i)).toBeTruthy()
    expect(
      screen.getByRole('link', { name: 'Jump to guest flow' }),
    ).toHaveProperty('getAttribute')
    expect(screen.getByRole('link', { name: 'Jump to guest flow' }).getAttribute('href')).toBe(
      '#schedule',
    )
    expect(screen.getByRole('navigation', { name: 'Section navigation' })).toBeTruthy()
    expect(screen.queryByLabelText('P&L home')).toBeNull()

    triggerIntersection(screen.getByRole('region', { name: 'Pati & Luka' }), false, 0)

    expect(screen.getByLabelText('P&L home')).toBeTruthy()

    expect(
      screen.getByRole('heading', { name: 'Guest Flow', level: 2 }),
    ).toBeTruthy()
    expect(screen.getAllByRole('heading', { level: 2 })[0]?.textContent).toBe('Guest Flow')
    expect(
      screen.getByRole('heading', { name: 'Places & Map', level: 2 }),
    ).toBeTruthy()
    expect(
      screen.getByRole('heading', { name: 'Travel & Parking', level: 2 }),
    ).toBeTruthy()
    expect(screen.getByRole('heading', { name: 'FAQ', level: 2 })).toBeTruthy()
    expect(
      screen.getByRole('heading', { name: 'Contact', level: 2 }),
    ).toBeTruthy()
  })

  it('tracks the active section in sticky navigation across the full shared logistics experience', () => {
    render(<HomePage />)

    const navigation = screen.getByRole('navigation', { name: 'Section navigation' })
    const navLinks = within(navigation).getAllByRole('link').slice(0, 5)

    expect(navLinks.map((link) => link.textContent)).toEqual([
      'Schedule',
      'Location',
      'Travel',
      'FAQ',
      'Contact',
    ])
    expect(within(navigation).getByRole('link', { name: 'Schedule' }).getAttribute('aria-current')).toBe(
      'true',
    )

    triggerIntersection(screen.getByRole('region', { name: 'Pati & Luka' }), false, 0)
    triggerIntersection(screen.getByRole('region', { name: 'FAQ' }), true, 0.8)

    expect(within(navigation).getByRole('link', { name: 'FAQ' }).getAttribute('aria-current')).toBe(
      'true',
    )
    expect(screen.getByLabelText('P&L home')).toBeTruthy()

    triggerIntersection(screen.getByRole('region', { name: 'Contact' }), true, 0.9)

    expect(
      within(navigation).getByRole('link', { name: 'Contact' }).getAttribute('aria-current'),
    ).toBe('true')
  })

  it('keeps schedule details collapsed by default and expands moments inline', () => {
    render(<HomePage />)

    const schedule = screen.getByRole('region', { name: 'Guest Flow' })

    expect(within(schedule).getByText(/broad view of the day comes first/i)).toBeTruthy()

    const arrivalButton = within(schedule).getByRole('button', {
      name: /Arriving in Sibenik/i,
    })
    const ceremonyButton = within(schedule).getByRole('button', {
      name: /Civil ceremony/i,
    })
    const celebrationButton = within(schedule).getByRole('button', {
      name: /Toast and lingering celebrations/i,
    })

    expect(arrivalButton.getAttribute('aria-expanded')).toBe('false')
    expect(ceremonyButton.getAttribute('aria-expanded')).toBe('false')
    expect(celebrationButton.getAttribute('aria-expanded')).toBe('false')
    expect(
      within(schedule).queryByText(/Use this window to arrive/i),
    ).toBeNull()

    fireEvent.click(arrivalButton)

    expect(arrivalButton.getAttribute('aria-expanded')).toBe('true')
    expect(within(schedule).getByText(/Use this window to arrive/i)).toBeTruthy()

    fireEvent.click(arrivalButton)

    expect(arrivalButton.getAttribute('aria-expanded')).toBe('false')
    expect(
      within(schedule).queryByText(/Use this window to arrive/i),
    ).toBeNull()
  })

  it('presents ceremony and party places before subordinate logistics points with travel guidance', () => {
    render(<HomePage />)

    const location = screen.getByRole('region', { name: 'Places & Map' })
    const placeHeadings = within(location).getAllByRole('heading', { level: 3 })

    expect(placeHeadings[0]?.textContent).toBe('Ceremony Place')
    expect(placeHeadings[1]?.textContent).toBe('Party Place')
    expect(within(location).getAllByText('Logistics Points')).toHaveLength(2)
    expect(within(location).getByText(/Guest parking near the waterfront/i)).toBeTruthy()
    expect(within(location).getByText(/Meeting point for guests who want to walk together/i)).toBeTruthy()

    const travel = screen.getByRole('region', { name: 'Travel & Parking' })

    expect(within(travel).getByText(/Arrive into the old town side first/i)).toBeTruthy()
    expect(within(travel).getByText(/More guidance for guests coming from abroad/i)).toBeTruthy()
  })

  it('shows the shared map by default on desktop', () => {
    setViewportWidth(1280)

    render(<HomePage />)

    const location = screen.getByRole('region', { name: 'Places & Map' })

    expect(within(location).getByRole('region', { name: 'Shared map' })).toBeTruthy()
    expect(within(location).getByText(/Focused on Ceremony Place/i)).toBeTruthy()
  })

  it('keeps the shared map collapsed on mobile until a place interaction expands and focuses it', () => {
    setViewportWidth(390)

    render(<HomePage />)

    const location = screen.getByRole('region', { name: 'Places & Map' })

    expect(within(location).queryByRole('region', { name: 'Shared map' })).toBeNull()

    fireEvent.click(within(location).getByRole('button', { name: /View Ceremony Place on map/i }))

    expect(within(location).getByRole('region', { name: 'Shared map' })).toBeTruthy()
    expect(within(location).getByText(/Focused on Ceremony Place/i)).toBeTruthy()

    fireEvent.click(within(location).getByRole('button', { name: /View Party Place on map/i }))

    expect(within(location).getByText(/Focused on Party Place/i)).toBeTruthy()
  })

  it('supports the complete mobile-first guest flow from schedule through contact actions', () => {
    setViewportWidth(390)

    render(<HomePage />)

    const schedule = screen.getByRole('region', { name: 'Guest Flow' })
    const location = screen.getByRole('region', { name: 'Places & Map' })
    const faq = screen.getByRole('region', { name: 'FAQ' })
    const contact = screen.getByRole('region', { name: 'Contact' })

    fireEvent.click(within(schedule).getByRole('button', { name: /Civil ceremony/i }))
    expect(
      within(schedule).getByText(/Expect a focused ceremony first/i),
    ).toBeTruthy()

    expect(within(location).queryByRole('region', { name: 'Shared map' })).toBeNull()
    fireEvent.click(within(location).getByRole('button', { name: /View Party Place on map/i }))
    expect(within(location).getByText(/Focused on Party Place/i)).toBeTruthy()

    fireEvent.click(within(faq).getByRole('button', { name: /Should we take photos during the vows/i }))
    expect(within(faq).getByText(/We would love phones tucked away/i)).toBeTruthy()

    expect(within(contact).getByRole('link', { name: 'Call Pati' }).getAttribute('href')).toBe(
      'tel:+385912345678',
    )
    expect(within(contact).getByRole('link', { name: 'WhatsApp Luka' }).getAttribute('href')).toBe(
      'https://wa.me/385987654321',
    )
  })

  it('keeps FAQ answers collapsed by default and expands them inline', () => {
    render(<HomePage />)

    const faq = screen.getByRole('region', { name: 'FAQ' })
    const attireButton = within(faq).getByRole('button', {
      name: /What should we wear/i,
    })

    expect(attireButton.getAttribute('aria-expanded')).toBe('false')
    expect(within(faq).queryByText(/Dress for a summer civil ceremony/i)).toBeNull()

    fireEvent.click(attireButton)

    expect(attireButton.getAttribute('aria-expanded')).toBe('true')
    expect(within(faq).getByText(/Dress for a summer civil ceremony/i)).toBeTruthy()

    fireEvent.click(attireButton)

    expect(attireButton.getAttribute('aria-expanded')).toBe('false')
    expect(within(faq).queryByText(/Dress for a summer civil ceremony/i)).toBeNull()
  })

  it('shows two equal contact cards with visible phone, call, message, and WhatsApp actions', () => {
    render(<HomePage />)

    const contact = screen.getByRole('region', { name: 'Contact' })

    expect(within(contact).getByRole('heading', { name: 'Pati', level: 3 })).toBeTruthy()
    expect(within(contact).getByRole('heading', { name: 'Luka', level: 3 })).toBeTruthy()
    expect(within(contact).getByText('+385 91 234 5678')).toBeTruthy()
    expect(within(contact).getByText('+385 98 765 4321')).toBeTruthy()
    expect(within(contact).getByLabelText('Portrait of Pati')).toBeTruthy()
    expect(within(contact).getByLabelText('Portrait of Luka')).toBeTruthy()

    expect(within(contact).getByRole('link', { name: 'Call Pati' }).getAttribute('href')).toBe(
      'tel:+385912345678',
    )
    expect(
      within(contact).getByRole('link', { name: 'Message Pati' }).getAttribute('href'),
    ).toBe('sms:+385912345678')
    expect(
      within(contact).getByRole('link', { name: 'WhatsApp Pati' }).getAttribute('href'),
    ).toBe('https://wa.me/385912345678')

    expect(within(contact).getByRole('link', { name: 'Call Luka' }).getAttribute('href')).toBe(
      'tel:+385987654321',
    )
    expect(
      within(contact).getByRole('link', { name: 'Message Luka' }).getAttribute('href'),
    ).toBe('sms:+385987654321')
    expect(
      within(contact).getByRole('link', { name: 'WhatsApp Luka' }).getAttribute('href'),
    ).toBe('https://wa.me/385987654321')
  })
})
