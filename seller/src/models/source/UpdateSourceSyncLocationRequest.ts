import { exists, mapValues } from '../../runtime.ts';
export interface UpdateSourceSyncLocationRequest {
  locationId: string;
}

export function UpdateSourceSyncLocationRequestFromJSON(json: any): UpdateSourceSyncLocationRequest {
  return UpdateSourceSyncLocationRequestFromJSONTyped(json, false);
}

export function UpdateSourceSyncLocationRequestFromJSONTyped(json: any, ignoreDiscriminator: boolean): UpdateSourceSyncLocationRequest {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'locationId': json['locationId'],
  };
}

export function UpdateSourceSyncLocationRequestToJSON(value?: UpdateSourceSyncLocationRequest | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'locationId': value.locationId,
  };
}

