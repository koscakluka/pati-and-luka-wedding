import { createFileRoute } from '@tanstack/react-router'

import { GiftRegistryPage } from '../components/gift-registry-page'
import { giftRegistryCopy } from '../content/gifts'
import { loadGiftStatuses } from '../lib/gift-registry.functions'

export const Route = createFileRoute('/gifts')({
  loader: () => loadGiftStatuses(),
  head: () => ({
    meta: [
      { title: giftRegistryCopy.en.metaTitle },
      { name: 'description', content: giftRegistryCopy.en.metaDescription },
    ],
  }),
  component: EnglishGiftRegistryRoute,
})

function EnglishGiftRegistryRoute() {
  return (
    <GiftRegistryPage language="en" initialStatuses={Route.useLoaderData()} />
  )
}
