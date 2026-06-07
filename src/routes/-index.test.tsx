// @vitest-environment jsdom

import { act, render, screen } from '@testing-library/react'
import { describe, expect, it } from 'vitest'

import { HomePage } from '../components/home-page'

let lastIntersectionCallback: IntersectionObserverCallback | undefined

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
})
