import { createFileRoute, redirect } from '@tanstack/react-router'

export const Route = createFileRoute('/en/gifts')({
  beforeLoad: () => {
    throw redirect({ to: '/gifts', replace: true, statusCode: 301 })
  },
})
