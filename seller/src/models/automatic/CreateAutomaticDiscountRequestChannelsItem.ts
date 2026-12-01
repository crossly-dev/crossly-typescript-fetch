export enum CreateAutomaticDiscountRequestChannelsItem {
  Rentals = 'rentals',
  Storefront = 'storefront',
  Live = 'live',
  Marketplace = 'marketplace',
  World = 'world',
  Pos = 'pos',
  Website = 'website'
}

export function CreateAutomaticDiscountRequestChannelsItemFromJSON(json: any): CreateAutomaticDiscountRequestChannelsItem {
  return CreateAutomaticDiscountRequestChannelsItemFromJSONTyped(json, false);
}

export function CreateAutomaticDiscountRequestChannelsItemFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateAutomaticDiscountRequestChannelsItem {
  return json as CreateAutomaticDiscountRequestChannelsItem;
}

export function CreateAutomaticDiscountRequestChannelsItemToJSON(value?: CreateAutomaticDiscountRequestChannelsItem | null): any {
  return value as any;
}

