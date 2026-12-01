import { exists, mapValues } from '../../runtime.ts';
export interface CreateSpatialStreetClaimResponseData {
  index: number;
  address: string;
}

export function CreateSpatialStreetClaimResponseDataFromJSON(json: any): CreateSpatialStreetClaimResponseData {
  return CreateSpatialStreetClaimResponseDataFromJSONTyped(json, false);
}

export function CreateSpatialStreetClaimResponseDataFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateSpatialStreetClaimResponseData {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'index': json['index'],
    'address': json['address'],
  };
}

export function CreateSpatialStreetClaimResponseDataToJSON(value?: CreateSpatialStreetClaimResponseData | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'index': value.index,
    'address': value.address,
  };
}

