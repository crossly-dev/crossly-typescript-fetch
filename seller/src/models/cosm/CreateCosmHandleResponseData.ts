import { exists, mapValues } from '../../runtime.ts';
export interface CreateCosmHandleResponseData {
  handle: string;
  burnedBaseUnits: string;
}

export function CreateCosmHandleResponseDataFromJSON(json: any): CreateCosmHandleResponseData {
  return CreateCosmHandleResponseDataFromJSONTyped(json, false);
}

export function CreateCosmHandleResponseDataFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateCosmHandleResponseData {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'handle': json['handle'],
    'burnedBaseUnits': json['burnedBaseUnits'],
  };
}

export function CreateCosmHandleResponseDataToJSON(value?: CreateCosmHandleResponseData | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'handle': value.handle,
    'burnedBaseUnits': value.burnedBaseUnits,
  };
}

