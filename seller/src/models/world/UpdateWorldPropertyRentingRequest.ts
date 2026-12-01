import { exists, mapValues } from '../../runtime.ts';
export interface UpdateWorldPropertyRentingRequest {
  autopay: boolean;
}

export function UpdateWorldPropertyRentingRequestFromJSON(json: any): UpdateWorldPropertyRentingRequest {
  return UpdateWorldPropertyRentingRequestFromJSONTyped(json, false);
}

export function UpdateWorldPropertyRentingRequestFromJSONTyped(json: any, ignoreDiscriminator: boolean): UpdateWorldPropertyRentingRequest {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'autopay': json['autopay'],
  };
}

export function UpdateWorldPropertyRentingRequestToJSON(value?: UpdateWorldPropertyRentingRequest | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'autopay': value.autopay,
  };
}

