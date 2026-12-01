import { exists, mapValues } from '../../runtime.ts';
export interface GetCosmEmployeeFeeQuoteResponseData {
  totalCents: number;
  totalBaseUnits: string;
  burnBaseUnits: string;
  poolBaseUnits: string;
}

export function GetCosmEmployeeFeeQuoteResponseDataFromJSON(json: any): GetCosmEmployeeFeeQuoteResponseData {
  return GetCosmEmployeeFeeQuoteResponseDataFromJSONTyped(json, false);
}

export function GetCosmEmployeeFeeQuoteResponseDataFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetCosmEmployeeFeeQuoteResponseData {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'totalCents': json['totalCents'],
    'totalBaseUnits': json['totalBaseUnits'],
    'burnBaseUnits': json['burnBaseUnits'],
    'poolBaseUnits': json['poolBaseUnits'],
  };
}

export function GetCosmEmployeeFeeQuoteResponseDataToJSON(value?: GetCosmEmployeeFeeQuoteResponseData | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'totalCents': value.totalCents,
    'totalBaseUnits': value.totalBaseUnits,
    'burnBaseUnits': value.burnBaseUnits,
    'poolBaseUnits': value.poolBaseUnits,
  };
}

