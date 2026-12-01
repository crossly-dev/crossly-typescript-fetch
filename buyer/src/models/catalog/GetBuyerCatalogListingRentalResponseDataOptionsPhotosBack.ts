import { exists, mapValues } from '../../runtime.ts';
/**
 * Photos the seller takes at inspection when it comes back: at least 2, the same as on the way out.
 */
export interface GetBuyerCatalogListingRentalResponseDataOptionsPhotosBack {
  count: number;
}

export function GetBuyerCatalogListingRentalResponseDataOptionsPhotosBackFromJSON(json: any): GetBuyerCatalogListingRentalResponseDataOptionsPhotosBack {
  return GetBuyerCatalogListingRentalResponseDataOptionsPhotosBackFromJSONTyped(json, false);
}

export function GetBuyerCatalogListingRentalResponseDataOptionsPhotosBackFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetBuyerCatalogListingRentalResponseDataOptionsPhotosBack {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'count': json['count'],
  };
}

export function GetBuyerCatalogListingRentalResponseDataOptionsPhotosBackToJSON(value?: GetBuyerCatalogListingRentalResponseDataOptionsPhotosBack | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'count': value.count,
  };
}

