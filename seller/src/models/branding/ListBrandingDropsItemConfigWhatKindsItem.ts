export enum ListBrandingDropsItemConfigWhatKindsItem {
  Listings = 'listings',
  Bundle = 'bundle',
  NewItems = 'new_items',
  MysteryBox = 'mystery_box',
  RaffleEntry = 'raffle_entry',
  NftTwin = 'nft_twin'
}

export function ListBrandingDropsItemConfigWhatKindsItemFromJSON(json: any): ListBrandingDropsItemConfigWhatKindsItem {
  return ListBrandingDropsItemConfigWhatKindsItemFromJSONTyped(json, false);
}

export function ListBrandingDropsItemConfigWhatKindsItemFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListBrandingDropsItemConfigWhatKindsItem {
  return json as ListBrandingDropsItemConfigWhatKindsItem;
}

export function ListBrandingDropsItemConfigWhatKindsItemToJSON(value?: ListBrandingDropsItemConfigWhatKindsItem | null): any {
  return value as any;
}

