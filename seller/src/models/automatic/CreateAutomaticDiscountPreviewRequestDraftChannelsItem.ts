export enum CreateAutomaticDiscountPreviewRequestDraftChannelsItem {
  Rentals = 'rentals',
  Storefront = 'storefront',
  Live = 'live',
  Marketplace = 'marketplace',
  World = 'world',
  Pos = 'pos',
  Website = 'website'
}

export function CreateAutomaticDiscountPreviewRequestDraftChannelsItemFromJSON(json: any): CreateAutomaticDiscountPreviewRequestDraftChannelsItem {
  return CreateAutomaticDiscountPreviewRequestDraftChannelsItemFromJSONTyped(json, false);
}

export function CreateAutomaticDiscountPreviewRequestDraftChannelsItemFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateAutomaticDiscountPreviewRequestDraftChannelsItem {
  return json as CreateAutomaticDiscountPreviewRequestDraftChannelsItem;
}

export function CreateAutomaticDiscountPreviewRequestDraftChannelsItemToJSON(value?: CreateAutomaticDiscountPreviewRequestDraftChannelsItem | null): any {
  return value as any;
}

