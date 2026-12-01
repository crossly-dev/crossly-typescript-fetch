import { exists, mapValues } from '../../runtime.ts';
export interface UpdateSpatialStreetOwnedRequest {
  admission: string;
}

export function UpdateSpatialStreetOwnedRequestFromJSON(json: any): UpdateSpatialStreetOwnedRequest {
  return UpdateSpatialStreetOwnedRequestFromJSONTyped(json, false);
}

export function UpdateSpatialStreetOwnedRequestFromJSONTyped(json: any, ignoreDiscriminator: boolean): UpdateSpatialStreetOwnedRequest {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'admission': json['admission'],
  };
}

export function UpdateSpatialStreetOwnedRequestToJSON(value?: UpdateSpatialStreetOwnedRequest | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'admission': value.admission,
  };
}

