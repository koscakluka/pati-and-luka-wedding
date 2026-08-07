import { createFileRoute } from '@tanstack/react-router'

import { GiftRegistryPage } from '../components/gift-registry-page'
import { giftRegistryCopy } from '../content/gifts'
import { loadGiftStatuses } from '../lib/gift-registry.functions'

export const Route = createFileRoute('/hr/pokloni')({
  loader: () => loadGiftStatuses(),
  head: () => ({
    meta: [
      { title: giftRegistryCopy.hr.metaTitle },
      { name: 'description', content: giftRegistryCopy.hr.metaDescription },
    ],
  }),
  component: CroatianGiftRegistryRoute,
})

function CroatianGiftRegistryRoute() {
  return (
    <GiftRegistryPage language="hr" initialStatuses={Route.useLoaderData()} />
  )
}
