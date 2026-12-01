export enum ListBrandingDropsItemConfigWherePlacementsItem {
  Storefront = 'storefront',
  Live = 'live',
  Wholesale = 'wholesale',
  World = 'world',
  Shop = 'shop',
  Site = 'site',
  Embed = 'embed'
}

export function ListBrandingDropsItemConfigWherePlacementsItemFromJSON(json: any): ListBrandingDropsItemConfigWherePlacementsItem {
  return ListBrandingDropsItemConfigWherePlacementsItemFromJSONTyped(json, false);
}

export function ListBrandingDropsItemConfigWherePlacementsItemFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListBrandingDropsItemConfigWherePlacementsItem {
  return json as ListBrandingDropsItemConfigWherePlacementsItem;
}

export function ListBrandingDropsItemConfigWherePlacementsItemToJSON(value?: ListBrandingDropsItemConfigWherePlacementsItem | null): any {
  return value as any;
}

