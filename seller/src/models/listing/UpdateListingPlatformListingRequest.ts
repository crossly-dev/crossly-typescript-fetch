import { exists, mapValues } from '../../runtime.ts';
export interface UpdateListingPlatformListingRequest {
  price: number;
}

export function UpdateListingPlatformListingRequestFromJSON(json: any): UpdateListingPlatformListingRequest {
  return UpdateListingPlatformListingRequestFromJSONTyped(json, false);
}

export function UpdateListingPlatformListingRequestFromJSONTyped(json: any, ignoreDiscriminator: boolean): UpdateListingPlatformListingRequest {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'price': json['price'],
  };
}

export function UpdateListingPlatformListingRequestToJSON(value?: UpdateListingPlatformListingRequest | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'price': value.price,
  };
}

