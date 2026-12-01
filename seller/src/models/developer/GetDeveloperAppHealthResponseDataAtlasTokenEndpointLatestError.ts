import { exists, mapValues } from '../../runtime.ts';
export interface GetDeveloperAppHealthResponseDataAtlasTokenEndpointLatestError {
  code: string;
  endpoint: string;
  at: string;
}

export function GetDeveloperAppHealthResponseDataAtlasTokenEndpointLatestErrorFromJSON(json: any): GetDeveloperAppHealthResponseDataAtlasTokenEndpointLatestError {
  return GetDeveloperAppHealthResponseDataAtlasTokenEndpointLatestErrorFromJSONTyped(json, false);
}

export function GetDeveloperAppHealthResponseDataAtlasTokenEndpointLatestErrorFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetDeveloperAppHealthResponseDataAtlasTokenEndpointLatestError {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'code': json['code'],
    'endpoint': json['endpoint'],
    'at': json['at'],
  };
}

export function GetDeveloperAppHealthResponseDataAtlasTokenEndpointLatestErrorToJSON(value?: GetDeveloperAppHealthResponseDataAtlasTokenEndpointLatestError | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'code': value.code,
    'endpoint': value.endpoint,
    'at': value.at,
  };
}

