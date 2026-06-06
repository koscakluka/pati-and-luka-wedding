// @vitest-environment jsdom

import { render, screen } from '@testing-library/react'
import { describe, expect, it } from 'vitest'

import { HomePage } from '../components/home-page'

describe('home route', () => {
  it('renders the shared logistics experience with the core sections', () => {
    render(<HomePage />)

    expect(
      screen.getByRole('heading', { name: 'Pati & Luka', level: 1 }),
    ).toBeTruthy()
    expect(screen.getByText('Civil Ceremony')).toBeTruthy()
    expect(
      screen.getByRole('link', { name: 'Jump to guest flow' }),
    ).toHaveProperty('getAttribute')
    expect(screen.getByRole('link', { name: 'Jump to guest flow' }).getAttribute('href')).toBe(
      '#schedule',
    )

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
