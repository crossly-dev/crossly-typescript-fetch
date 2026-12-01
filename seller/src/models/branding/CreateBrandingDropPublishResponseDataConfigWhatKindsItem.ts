export enum CreateBrandingDropPublishResponseDataConfigWhatKindsItem {
  Listings = 'listings',
  Bundle = 'bundle',
  NewItems = 'new_items',
  MysteryBox = 'mystery_box',
  RaffleEntry = 'raffle_entry',
  NftTwin = 'nft_twin'
}

export function CreateBrandingDropPublishResponseDataConfigWhatKindsItemFromJSON(json: any): CreateBrandingDropPublishResponseDataConfigWhatKindsItem {
  return CreateBrandingDropPublishResponseDataConfigWhatKindsItemFromJSONTyped(json, false);
}

export function CreateBrandingDropPublishResponseDataConfigWhatKindsItemFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateBrandingDropPublishResponseDataConfigWhatKindsItem {
  return json as CreateBrandingDropPublishResponseDataConfigWhatKindsItem;
}

export function CreateBrandingDropPublishResponseDataConfigWhatKindsItemToJSON(value?: CreateBrandingDropPublishResponseDataConfigWhatKindsItem | null): any {
  return value as any;
}

