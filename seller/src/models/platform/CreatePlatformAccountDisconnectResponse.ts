import { exists, mapValues } from '../../runtime.ts';
export interface CreatePlatformAccountDisconnectResponse {
  archived: number;
}

export function CreatePlatformAccountDisconnectResponseFromJSON(json: any): CreatePlatformAccountDisconnectResponse {
  return CreatePlatformAccountDisconnectResponseFromJSONTyped(json, false);
}

export function CreatePlatformAccountDisconnectResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreatePlatformAccountDisconnectResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'archived': json['archived'],
  };
}

export function CreatePlatformAccountDisconnectResponseToJSON(value?: CreatePlatformAccountDisconnectResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'archived': value.archived,
  };
}

