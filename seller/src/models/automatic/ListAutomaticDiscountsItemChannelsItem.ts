export enum ListAutomaticDiscountsItemChannelsItem {
  Rentals = 'rentals',
  Storefront = 'storefront',
  Live = 'live',
  Marketplace = 'marketplace',
  World = 'world',
  Pos = 'pos',
  Website = 'website'
}

export function ListAutomaticDiscountsItemChannelsItemFromJSON(json: any): ListAutomaticDiscountsItemChannelsItem {
  return ListAutomaticDiscountsItemChannelsItemFromJSONTyped(json, false);
}

export function ListAutomaticDiscountsItemChannelsItemFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListAutomaticDiscountsItemChannelsItem {
  return json as ListAutomaticDiscountsItemChannelsItem;
}

export function ListAutomaticDiscountsItemChannelsItemToJSON(value?: ListAutomaticDiscountsItemChannelsItem | null): any {
  return value as any;
}

