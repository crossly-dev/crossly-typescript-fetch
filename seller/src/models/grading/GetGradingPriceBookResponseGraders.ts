import { exists, mapValues } from '../../runtime.ts';
export interface GetGradingPriceBookResponseGraders {
  slug: string;
  name: string;
  /**
   * Cheapest first.
   */
  tiers: Array<{ [key: string]: any; }>;
  /**
   * The add-ons this grader takes right now (priced ones only).
   */
  addOns: Array<{ [key: string]: any; }>;
}

export function GetGradingPriceBookResponseGradersFromJSON(json: any): GetGradingPriceBookResponseGraders {
  return GetGradingPriceBookResponseGradersFromJSONTyped(json, false);
}

export function GetGradingPriceBookResponseGradersFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetGradingPriceBookResponseGraders {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'slug': json['slug'],
    'name': json['name'],
    'tiers': json['tiers'],
    'addOns': json['addOns'],
  };
}

export function GetGradingPriceBookResponseGradersToJSON(value?: GetGradingPriceBookResponseGraders | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'slug': value.slug,
    'name': value.name,
    'tiers': value.tiers,
    'addOns': value.addOns,
  };
}

