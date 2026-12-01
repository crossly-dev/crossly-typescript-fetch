import { exists, mapValues } from '../../runtime.ts';
export interface UpdateDeveloperAppListingRequest {
  listed: boolean;
}

export function UpdateDeveloperAppListingRequestFromJSON(json: any): UpdateDeveloperAppListingRequest {
  return UpdateDeveloperAppListingRequestFromJSONTyped(json, false);
}

export function UpdateDeveloperAppListingRequestFromJSONTyped(json: any, ignoreDiscriminator: boolean): UpdateDeveloperAppListingRequest {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'listed': json['listed'],
  };
}

export function UpdateDeveloperAppListingRequestToJSON(value?: UpdateDeveloperAppListingRequest | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'listed': value.listed,
  };
}

