import { exists, mapValues } from '../../runtime.ts';
export interface CreateAuthSessionSignOutRequest {
  sessionIds: Array<string>;
}

export function CreateAuthSessionSignOutRequestFromJSON(json: any): CreateAuthSessionSignOutRequest {
  return CreateAuthSessionSignOutRequestFromJSONTyped(json, false);
}

export function CreateAuthSessionSignOutRequestFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateAuthSessionSignOutRequest {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'sessionIds': json['sessionIds'],
  };
}

export function CreateAuthSessionSignOutRequestToJSON(value?: CreateAuthSessionSignOutRequest | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'sessionIds': value.sessionIds,
  };
}

