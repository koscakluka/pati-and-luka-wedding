import { createServerFn } from '@tanstack/react-start'

export const loadGiftStatuses = createServerFn({ method: 'GET' }).handler(
  async () => {
    const { readGiftStatuses } = await import('./gift-registry.server')

    return readGiftStatuses()
  },
)
