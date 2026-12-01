import { exists, mapValues } from '../../runtime.ts';
export interface UpdateMeRequest {
  displayName?: string;
}

export function UpdateMeRequestFromJSON(json: any): UpdateMeRequest {
  return UpdateMeRequestFromJSONTyped(json, false);
}

export function UpdateMeRequestFromJSONTyped(json: any, ignoreDiscriminator: boolean): UpdateMeRequest {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'displayName': !exists(json, 'displayName') ? undefined : json['displayName'],
  };
}

export function UpdateMeRequestToJSON(value?: UpdateMeRequest | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'displayName': value.displayName,
  };
}

