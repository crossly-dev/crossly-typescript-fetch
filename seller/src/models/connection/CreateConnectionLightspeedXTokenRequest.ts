import { exists, mapValues } from '../../runtime.ts';
export interface CreateConnectionLightspeedXTokenRequest {
  domainPrefix: string;
  accessToken: string;
}

export function CreateConnectionLightspeedXTokenRequestFromJSON(json: any): CreateConnectionLightspeedXTokenRequest {
  return CreateConnectionLightspeedXTokenRequestFromJSONTyped(json, false);
}

export function CreateConnectionLightspeedXTokenRequestFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateConnectionLightspeedXTokenRequest {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'domainPrefix': json['domainPrefix'],
    'accessToken': json['accessToken'],
  };
}

export function CreateConnectionLightspeedXTokenRequestToJSON(value?: CreateConnectionLightspeedXTokenRequest | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'domainPrefix': value.domainPrefix,
    'accessToken': value.accessToken,
  };
}

