export enum ListDiscountHoldersItemChannelsItem {
  Rentals = 'rentals',
  Storefront = 'storefront',
  Live = 'live',
  Marketplace = 'marketplace',
  World = 'world',
  Pos = 'pos',
  Website = 'website'
}

export function ListDiscountHoldersItemChannelsItemFromJSON(json: any): ListDiscountHoldersItemChannelsItem {
  return ListDiscountHoldersItemChannelsItemFromJSONTyped(json, false);
}

export function ListDiscountHoldersItemChannelsItemFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListDiscountHoldersItemChannelsItem {
  return json as ListDiscountHoldersItemChannelsItem;
}

export function ListDiscountHoldersItemChannelsItemToJSON(value?: ListDiscountHoldersItemChannelsItem | null): any {
  return value as any;
}

