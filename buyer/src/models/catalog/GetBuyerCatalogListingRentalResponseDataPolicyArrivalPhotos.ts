import { exists, mapValues } from '../../runtime.ts';
export interface GetBuyerCatalogListingRentalResponseDataPolicyArrivalPhotos {
  required: boolean;
  windowHours: number;
}

export function GetBuyerCatalogListingRentalResponseDataPolicyArrivalPhotosFromJSON(json: any): GetBuyerCatalogListingRentalResponseDataPolicyArrivalPhotos {
  return GetBuyerCatalogListingRentalResponseDataPolicyArrivalPhotosFromJSONTyped(json, false);
}

export function GetBuyerCatalogListingRentalResponseDataPolicyArrivalPhotosFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetBuyerCatalogListingRentalResponseDataPolicyArrivalPhotos {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'required': json['required'],
    'windowHours': json['windowHours'],
  };
}

export function GetBuyerCatalogListingRentalResponseDataPolicyArrivalPhotosToJSON(value?: GetBuyerCatalogListingRentalResponseDataPolicyArrivalPhotos | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'required': value.required,
    'windowHours': value.windowHours,
  };
}

