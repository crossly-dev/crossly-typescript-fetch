import { exists, mapValues } from '../../runtime.ts';
export interface GetBuyerCatalogListingRentalResponseDataOptionsLengthDiscounts {
  minDays: number;
  bps: number;
}

export function GetBuyerCatalogListingRentalResponseDataOptionsLengthDiscountsFromJSON(json: any): GetBuyerCatalogListingRentalResponseDataOptionsLengthDiscounts {
  return GetBuyerCatalogListingRentalResponseDataOptionsLengthDiscountsFromJSONTyped(json, false);
}

export function GetBuyerCatalogListingRentalResponseDataOptionsLengthDiscountsFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetBuyerCatalogListingRentalResponseDataOptionsLengthDiscounts {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'minDays': json['minDays'],
    'bps': json['bps'],
  };
}

export function GetBuyerCatalogListingRentalResponseDataOptionsLengthDiscountsToJSON(value?: GetBuyerCatalogListingRentalResponseDataOptionsLengthDiscounts | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'minDays': value.minDays,
    'bps': value.bps,
  };
}

