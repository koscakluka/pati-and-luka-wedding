// @vitest-environment jsdom

import { act, cleanup, fireEvent, render, screen, within } from '@testing-library/react'
import { afterEach, describe, expect, it } from 'vitest'

import { HomePage } from '../components/home-page'

let lastIntersectionCallback: IntersectionObserverCallback | undefined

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

  constructor(callback: IntersectionObserverCallback) {
    lastIntersectionCallback = callback
  }

  disconnect() {}
  observe() {}
  takeRecords(): IntersectionObserverEntry[] {
    return []
  }
  unobserve() {}
}

globalThis.IntersectionObserver = MockIntersectionObserver

afterEach(() => {
  cleanup()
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

    act(() => {
      lastIntersectionCallback?.(
        [
          {
            boundingClientRect: {} as DOMRectReadOnly,
            intersectionRatio: 0,
            intersectionRect: {} as DOMRectReadOnly,
            isIntersecting: false,
            rootBounds: null,
            target: screen.getByRole('heading', { name: 'Pati & Luka', level: 1 }),
            time: 0,
          } as IntersectionObserverEntry,
        ],
        {} as IntersectionObserver,
      )
    })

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
})
