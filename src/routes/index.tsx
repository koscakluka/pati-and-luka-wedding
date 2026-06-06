import { createFileRoute } from '@tanstack/react-router'

import { HomePage } from '../components/home-page'

export const Route = createFileRoute('/')({
  head: () => ({
    meta: [
      {
        title: 'Pati & Luka | Civil Ceremony',
      },
      {
        name: 'description',
        content:
          'A shared logistics guide for Pati and Luka\'s civil ceremony on 13 August 2026.',
      },
    ],
  }),
  component: HomePage,
})
