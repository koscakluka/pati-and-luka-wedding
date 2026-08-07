import type { Gift } from '../content/gifts'

type GiftRegistryStore = {
  get: (key: string) => Promise<string | null>
  put: (key: string, value: string) => Promise<void>
  delete: (key: string) => Promise<void>
}

export type GiftStatuses = Record<string, boolean>

export function giftStatusKey(giftId: string) {
  return `gift:${giftId}:bought`
}

export async function readGiftStatusesFromStore(
  store: GiftRegistryStore,
  registryGifts: readonly Gift[],
): Promise<GiftStatuses> {
  const entries = await Promise.all(
    registryGifts.map(async (gift) => {
      const value = await store.get(giftStatusKey(gift.id))

      return [gift.id, value !== null] as const
    }),
  )

  return Object.fromEntries(entries)
}

export async function setGiftBoughtInStore(
  store: GiftRegistryStore,
  giftId: string,
  bought: boolean,
) {
  const key = giftStatusKey(giftId)

  if (bought) {
    await store.put(key, '1')
  } else {
    await store.delete(key)
  }
}
