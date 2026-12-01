export enum ListDiscountCodesItemRulesChannelsItem {
  Rentals = 'rentals',
  Storefront = 'storefront',
  Live = 'live',
  Marketplace = 'marketplace',
  World = 'world',
  Pos = 'pos',
  Website = 'website'
}

export function ListDiscountCodesItemRulesChannelsItemFromJSON(json: any): ListDiscountCodesItemRulesChannelsItem {
  return ListDiscountCodesItemRulesChannelsItemFromJSONTyped(json, false);
}

export function ListDiscountCodesItemRulesChannelsItemFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListDiscountCodesItemRulesChannelsItem {
  return json as ListDiscountCodesItemRulesChannelsItem;
}

export function ListDiscountCodesItemRulesChannelsItemToJSON(value?: ListDiscountCodesItemRulesChannelsItem | null): any {
  return value as any;
}

