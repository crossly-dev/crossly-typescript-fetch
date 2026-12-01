export enum CreateDiscountCodeRequestRulesChannelsItem {
  Rentals = 'rentals',
  Storefront = 'storefront',
  Live = 'live',
  Marketplace = 'marketplace',
  World = 'world',
  Pos = 'pos',
  Website = 'website'
}

export function CreateDiscountCodeRequestRulesChannelsItemFromJSON(json: any): CreateDiscountCodeRequestRulesChannelsItem {
  return CreateDiscountCodeRequestRulesChannelsItemFromJSONTyped(json, false);
}

export function CreateDiscountCodeRequestRulesChannelsItemFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateDiscountCodeRequestRulesChannelsItem {
  return json as CreateDiscountCodeRequestRulesChannelsItem;
}

export function CreateDiscountCodeRequestRulesChannelsItemToJSON(value?: CreateDiscountCodeRequestRulesChannelsItem | null): any {
  return value as any;
}

