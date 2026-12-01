import { exists, mapValues } from '../../runtime.ts';
export interface GetWorldAuroraResponseDataSales {
  family: GetWorldAuroraResponseDataSalesFamilyEnum;
  /**
   * Whole hours since the sale (0 = this hour).
   */
  ageHours: number;
  /**
   * Sold in the last AURORA_FRESH_MS.
   */
  fresh: boolean;
}

export enum GetWorldAuroraResponseDataSalesFamilyEnum {
  Other = 'other',
  Media = 'media',
  Cards = 'cards',
  Coins = 'coins',
  Jewellery = 'jewellery',
  Electronics = 'electronics',
  Fashion = 'fashion',
  Toys = 'toys'
}

export function GetWorldAuroraResponseDataSalesFromJSON(json: any): GetWorldAuroraResponseDataSales {
  return GetWorldAuroraResponseDataSalesFromJSONTyped(json, false);
}

export function GetWorldAuroraResponseDataSalesFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetWorldAuroraResponseDataSales {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'family': json['family'],
    'ageHours': json['ageHours'],
    'fresh': json['fresh'],
  };
}

export function GetWorldAuroraResponseDataSalesToJSON(value?: GetWorldAuroraResponseDataSales | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'family': value.family,
    'ageHours': value.ageHours,
    'fresh': value.fresh,
  };
}

