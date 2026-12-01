import { exists, mapValues } from '../../runtime.ts';
export interface GetDiscountOfferRuleResponseDataRulesExclusions {
  /**
   * Leave new-with-tags items alone (Crossly condition `new`).
   */
  nwt: boolean;
  /**
   * Category names (contains, any case).
   */
  categories: Array<string>;
  /**
   * Listings created less than this many hours ago; 0 = no limit.
   */
  listedUnderHours: number;
  /**
   * Inventory item labels.
   */
  labels: Array<string>;
  /**
   * Exact SKUs.
   */
  skus: Array<string>;
}

export function GetDiscountOfferRuleResponseDataRulesExclusionsFromJSON(json: any): GetDiscountOfferRuleResponseDataRulesExclusions {
  return GetDiscountOfferRuleResponseDataRulesExclusionsFromJSONTyped(json, false);
}

export function GetDiscountOfferRuleResponseDataRulesExclusionsFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetDiscountOfferRuleResponseDataRulesExclusions {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'nwt': json['nwt'],
    'categories': json['categories'],
    'listedUnderHours': json['listedUnderHours'],
    'labels': json['labels'],
    'skus': json['skus'],
  };
}

export function GetDiscountOfferRuleResponseDataRulesExclusionsToJSON(value?: GetDiscountOfferRuleResponseDataRulesExclusions | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'nwt': value.nwt,
    'categories': value.categories,
    'listedUnderHours': value.listedUnderHours,
    'labels': value.labels,
    'skus': value.skus,
  };
}

