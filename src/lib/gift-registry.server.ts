import { env } from 'cloudflare:workers'

import { gifts } from '../content/gifts'
import {
  readGiftStatusesFromStore,
  setGiftBoughtInStore,
} from './gift-registry-store'
import type { GiftStatuses } from './gift-registry-store'

export async function readGiftStatuses(): Promise<GiftStatuses> {
  return readGiftStatusesFromStore(env.GIFT_REGISTRY, gifts)
}

export async function setGiftBought(giftId: string, bought: boolean) {
  await setGiftBoughtInStore(env.GIFT_REGISTRY, giftId, bought)
}
