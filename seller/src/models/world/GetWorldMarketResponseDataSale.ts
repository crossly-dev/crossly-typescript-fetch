import { exists, mapValues } from '../../runtime.ts';
export interface GetWorldMarketResponseDataSale {
  /**
   * deed listing id, lease id, street listing id, or null for Crossly's vacant plot.
   */
  listingId?: string | null;
  priceCents: number;
  per: GetWorldMarketResponseDataSalePerEnum;
  seller: GetWorldMarketResponseDataSaleSellerEnum;
  /**
   * Plot maintenance after a purchase / a street's weekly upkeep, cents a week.
   */
  upkeepWeeklyCents?: number | null;
}

export enum GetWorldMarketResponseDataSalePerEnum {
  Week = 'week',
  Once = 'once'
}/**
*/
export enum GetWorldMarketResponseDataSaleSellerEnum {
  Crossly = 'crossly',
  Owner = 'owner'
}

export function GetWorldMarketResponseDataSaleFromJSON(json: any): GetWorldMarketResponseDataSale {
  return GetWorldMarketResponseDataSaleFromJSONTyped(json, false);
}

export function GetWorldMarketResponseDataSaleFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetWorldMarketResponseDataSale {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'listingId': !exists(json, 'listingId') ? undefined : json['listingId'],
    'priceCents': json['priceCents'],
    'per': json['per'],
    'seller': json['seller'],
    'upkeepWeeklyCents': !exists(json, 'upkeepWeeklyCents') ? undefined : json['upkeepWeeklyCents'],
  };
}

export function GetWorldMarketResponseDataSaleToJSON(value?: GetWorldMarketResponseDataSale | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'listingId': value.listingId,
    'priceCents': value.priceCents,
    'per': value.per,
    'seller': value.seller,
    'upkeepWeeklyCents': value.upkeepWeeklyCents,
  };
}

