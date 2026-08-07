import { createFileRoute } from '@tanstack/react-router'

import { isGiftId } from '../content/gifts'

export const Route = createFileRoute('/api/gifts/$giftId')({
  server: {
    handlers: {
      PUT: async ({ params, request }) => {
        if (!isGiftId(params.giftId)) {
          return Response.json(
            { error: 'Gift not found' },
            { status: 404, headers: { 'Cache-Control': 'no-store' } },
          )
        }

        let body: unknown

        try {
          body = await request.json()
        } catch {
          return Response.json(
            { error: 'Invalid JSON body' },
            { status: 400, headers: { 'Cache-Control': 'no-store' } },
          )
        }

        if (
          typeof body !== 'object' ||
          body === null ||
          !('bought' in body) ||
          typeof body.bought !== 'boolean'
        ) {
          return Response.json(
            { error: 'Expected a boolean bought property' },
            { status: 400, headers: { 'Cache-Control': 'no-store' } },
          )
        }

        const { setGiftBought } = await import('../lib/gift-registry.server')
        await setGiftBought(params.giftId, body.bought)

        return Response.json(
          { giftId: params.giftId, bought: body.bought },
          { headers: { 'Cache-Control': 'no-store' } },
        )
      },
    },
  },
})
