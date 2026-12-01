import { exists, mapValues } from '../../runtime.ts';
export interface GetBuyerCatalogListingRentalResponseDataOptionsPhotosOut {
  count: number;
  guidance?: string | null;
}

export function GetBuyerCatalogListingRentalResponseDataOptionsPhotosOutFromJSON(json: any): GetBuyerCatalogListingRentalResponseDataOptionsPhotosOut {
  return GetBuyerCatalogListingRentalResponseDataOptionsPhotosOutFromJSONTyped(json, false);
}

export function GetBuyerCatalogListingRentalResponseDataOptionsPhotosOutFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetBuyerCatalogListingRentalResponseDataOptionsPhotosOut {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'count': json['count'],
    'guidance': !exists(json, 'guidance') ? undefined : json['guidance'],
  };
}

export function GetBuyerCatalogListingRentalResponseDataOptionsPhotosOutToJSON(value?: GetBuyerCatalogListingRentalResponseDataOptionsPhotosOut | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'count': value.count,
    'guidance': value.guidance,
  };
}

