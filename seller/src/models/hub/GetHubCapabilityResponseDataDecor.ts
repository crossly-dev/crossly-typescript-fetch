import { exists, mapValues } from '../../runtime.ts';
export interface GetHubCapabilityResponseDataDecor {
  live: boolean;
  message?: string | null;
}

export function GetHubCapabilityResponseDataDecorFromJSON(json: any): GetHubCapabilityResponseDataDecor {
  return GetHubCapabilityResponseDataDecorFromJSONTyped(json, false);
}

export function GetHubCapabilityResponseDataDecorFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetHubCapabilityResponseDataDecor {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'live': json['live'],
    'message': !exists(json, 'message') ? undefined : json['message'],
  };
}

export function GetHubCapabilityResponseDataDecorToJSON(value?: GetHubCapabilityResponseDataDecor | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'live': value.live,
    'message': value.message,
  };
}

