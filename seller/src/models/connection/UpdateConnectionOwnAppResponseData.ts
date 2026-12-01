import { exists, mapValues } from '../../runtime.ts';
export interface UpdateConnectionOwnAppResponseData {
  platform: string;
  verified: boolean;
}

export function UpdateConnectionOwnAppResponseDataFromJSON(json: any): UpdateConnectionOwnAppResponseData {
  return UpdateConnectionOwnAppResponseDataFromJSONTyped(json, false);
}

export function UpdateConnectionOwnAppResponseDataFromJSONTyped(json: any, ignoreDiscriminator: boolean): UpdateConnectionOwnAppResponseData {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'platform': json['platform'],
    'verified': json['verified'],
  };
}

export function UpdateConnectionOwnAppResponseDataToJSON(value?: UpdateConnectionOwnAppResponseData | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'platform': value.platform,
    'verified': value.verified,
  };
}

