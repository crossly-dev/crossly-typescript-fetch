import { exists, mapValues } from '../../runtime.ts';
export interface GetCbxPoolResponseData {
  poolBaseUnits: string;
}

export function GetCbxPoolResponseDataFromJSON(json: any): GetCbxPoolResponseData {
  return GetCbxPoolResponseDataFromJSONTyped(json, false);
}

export function GetCbxPoolResponseDataFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetCbxPoolResponseData {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'poolBaseUnits': json['poolBaseUnits'],
  };
}

export function GetCbxPoolResponseDataToJSON(value?: GetCbxPoolResponseData | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'poolBaseUnits': value.poolBaseUnits,
  };
}

