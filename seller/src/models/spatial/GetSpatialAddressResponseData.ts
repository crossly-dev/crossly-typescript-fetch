import { exists, mapValues } from '../../runtime.ts';
export interface GetSpatialAddressResponseData {
  address: string;
  publicSlug: string;
  name: string;
}

export function GetSpatialAddressResponseDataFromJSON(json: any): GetSpatialAddressResponseData {
  return GetSpatialAddressResponseDataFromJSONTyped(json, false);
}

export function GetSpatialAddressResponseDataFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetSpatialAddressResponseData {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'address': json['address'],
    'publicSlug': json['publicSlug'],
    'name': json['name'],
  };
}

export function GetSpatialAddressResponseDataToJSON(value?: GetSpatialAddressResponseData | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'address': value.address,
    'publicSlug': value.publicSlug,
    'name': value.name,
  };
}

