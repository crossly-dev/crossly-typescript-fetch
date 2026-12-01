import { exists, mapValues } from '../../runtime.ts';
import {
  GetCosmBalanceResponseData,
  GetCosmBalanceResponseDataFromJSON,
  GetCosmBalanceResponseDataFromJSONTyped,
  GetCosmBalanceResponseDataToJSON,
} from './GetCosmBalanceResponseData.ts';

export interface GetCosmBalanceResponse {
  data: GetCosmBalanceResponseData;
}

export function GetCosmBalanceResponseFromJSON(json: any): GetCosmBalanceResponse {
  return GetCosmBalanceResponseFromJSONTyped(json, false);
}

export function GetCosmBalanceResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetCosmBalanceResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'data': GetCosmBalanceResponseDataFromJSON(json['data']),
  };
}

export function GetCosmBalanceResponseToJSON(value?: GetCosmBalanceResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'data': GetCosmBalanceResponseDataToJSON(value.data),
  };
}

