import { exists, mapValues } from '../../runtime.ts';
export interface ListLoyaltyRewardsItemPerkOneOfScope {
  mode: ListLoyaltyRewardsItemPerkOneOfScopeModeEnum;
  listingIds: Array<string>;
  categories: Array<string>;
  tags: Array<string>;
  brands: Array<string>;
  conditions: Array<string>;
  collectionIds: Array<string>;
  catalogIds: Array<string>;
  priceMinCents?: number | null;
  priceMaxCents?: number | null;
}

export enum ListLoyaltyRewardsItemPerkOneOfScopeModeEnum {
  All = 'all',
  Selection = 'selection'
}

export function ListLoyaltyRewardsItemPerkOneOfScopeFromJSON(json: any): ListLoyaltyRewardsItemPerkOneOfScope {
  return ListLoyaltyRewardsItemPerkOneOfScopeFromJSONTyped(json, false);
}

export function ListLoyaltyRewardsItemPerkOneOfScopeFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListLoyaltyRewardsItemPerkOneOfScope {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'mode': json['mode'],
    'listingIds': json['listingIds'],
    'categories': json['categories'],
    'tags': json['tags'],
    'brands': json['brands'],
    'conditions': json['conditions'],
    'collectionIds': json['collectionIds'],
    'catalogIds': json['catalogIds'],
    'priceMinCents': !exists(json, 'priceMinCents') ? undefined : json['priceMinCents'],
    'priceMaxCents': !exists(json, 'priceMaxCents') ? undefined : json['priceMaxCents'],
  };
}

export function ListLoyaltyRewardsItemPerkOneOfScopeToJSON(value?: ListLoyaltyRewardsItemPerkOneOfScope | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'mode': value.mode,
    'listingIds': value.listingIds,
    'categories': value.categories,
    'tags': value.tags,
    'brands': value.brands,
    'conditions': value.conditions,
    'collectionIds': value.collectionIds,
    'catalogIds': value.catalogIds,
    'priceMinCents': value.priceMinCents,
    'priceMaxCents': value.priceMaxCents,
  };
}

