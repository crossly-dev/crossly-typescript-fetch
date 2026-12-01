export enum GetDiscountHolderResponseDataChannelsItem {
  Rentals = 'rentals',
  Storefront = 'storefront',
  Live = 'live',
  Marketplace = 'marketplace',
  World = 'world',
  Pos = 'pos',
  Website = 'website'
}

export function GetDiscountHolderResponseDataChannelsItemFromJSON(json: any): GetDiscountHolderResponseDataChannelsItem {
  return GetDiscountHolderResponseDataChannelsItemFromJSONTyped(json, false);
}

export function GetDiscountHolderResponseDataChannelsItemFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetDiscountHolderResponseDataChannelsItem {
  return json as GetDiscountHolderResponseDataChannelsItem;
}

export function GetDiscountHolderResponseDataChannelsItemToJSON(value?: GetDiscountHolderResponseDataChannelsItem | null): any {
  return value as any;
}

