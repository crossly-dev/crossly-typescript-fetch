import { exists, mapValues } from '../../runtime.ts';
export interface UpdateWorldSpaceResponseData {
  updated: boolean;
}

export function UpdateWorldSpaceResponseDataFromJSON(json: any): UpdateWorldSpaceResponseData {
  return UpdateWorldSpaceResponseDataFromJSONTyped(json, false);
}

export function UpdateWorldSpaceResponseDataFromJSONTyped(json: any, ignoreDiscriminator: boolean): UpdateWorldSpaceResponseData {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'updated': json['updated'],
  };
}

export function UpdateWorldSpaceResponseDataToJSON(value?: UpdateWorldSpaceResponseData | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'updated': value.updated,
  };
}

