import { exists, mapValues } from '../../runtime.ts';
export interface CreatePromoRuleRequestConditionsEligible {
  mode?: CreatePromoRuleRequestConditionsEligibleModeEnum;
  listingIds?: Array<string>;
  categories?: Array<string>;
  tags?: Array<string>;
  brands?: Array<string>;
  conditions?: Array<string>;
  collectionIds?: Array<string>;
  catalogIds?: Array<string>;
  priceMinCents?: number | null;
  priceMaxCents?: number | null;
}

export enum CreatePromoRuleRequestConditionsEligibleModeEnum {
  All = 'all',
  Selection = 'selection'
}

export function CreatePromoRuleRequestConditionsEligibleFromJSON(json: any): CreatePromoRuleRequestConditionsEligible {
  return CreatePromoRuleRequestConditionsEligibleFromJSONTyped(json, false);
}

export function CreatePromoRuleRequestConditionsEligibleFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreatePromoRuleRequestConditionsEligible {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'mode': !exists(json, 'mode') ? undefined : json['mode'],
    'listingIds': !exists(json, 'listingIds') ? undefined : json['listingIds'],
    'categories': !exists(json, 'categories') ? undefined : json['categories'],
    'tags': !exists(json, 'tags') ? undefined : json['tags'],
    'brands': !exists(json, 'brands') ? undefined : json['brands'],
    'conditions': !exists(json, 'conditions') ? undefined : json['conditions'],
    'collectionIds': !exists(json, 'collectionIds') ? undefined : json['collectionIds'],
    'catalogIds': !exists(json, 'catalogIds') ? undefined : json['catalogIds'],
    'priceMinCents': !exists(json, 'priceMinCents') ? undefined : json['priceMinCents'],
    'priceMaxCents': !exists(json, 'priceMaxCents') ? undefined : json['priceMaxCents'],
  };
}

export function CreatePromoRuleRequestConditionsEligibleToJSON(value?: CreatePromoRuleRequestConditionsEligible | null): any {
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

