import { exists, mapValues } from '../../runtime.ts';
export interface GetCbxRevenueResponseData {
  accruedBaseUnits: string;
}

export function GetCbxRevenueResponseDataFromJSON(json: any): GetCbxRevenueResponseData {
  return GetCbxRevenueResponseDataFromJSONTyped(json, false);
}

export function GetCbxRevenueResponseDataFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetCbxRevenueResponseData {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'accruedBaseUnits': json['accruedBaseUnits'],
  };
}

export function GetCbxRevenueResponseDataToJSON(value?: GetCbxRevenueResponseData | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'accruedBaseUnits': value.accruedBaseUnits,
  };
}

