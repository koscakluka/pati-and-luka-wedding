import { createFileRoute } from '@tanstack/react-router'

import { GiftRegistryPage } from '../components/gift-registry-page'
import { giftRegistryCopy } from '../content/gifts'
import { loadGiftStatuses } from '../lib/gift-registry.functions'

export const Route = createFileRoute('/ro/cadouri')({
  loader: () => loadGiftStatuses(),
  head: () => ({
    meta: [
      { title: giftRegistryCopy.ro.metaTitle },
      { name: 'description', content: giftRegistryCopy.ro.metaDescription },
    ],
  }),
  component: RomanianGiftRegistryRoute,
})

function RomanianGiftRegistryRoute() {
  return (
    <GiftRegistryPage language="ro" initialStatuses={Route.useLoaderData()} />
  )
}
