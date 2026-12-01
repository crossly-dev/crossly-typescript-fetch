import { exists, mapValues } from '../../runtime.ts';
import {
  GetWorldCosmBalanceResponseData,
  GetWorldCosmBalanceResponseDataFromJSON,
  GetWorldCosmBalanceResponseDataFromJSONTyped,
  GetWorldCosmBalanceResponseDataToJSON,
} from './GetWorldCosmBalanceResponseData.ts';

export interface GetWorldCosmBalanceResponse {
  data: GetWorldCosmBalanceResponseData;
}

export function GetWorldCosmBalanceResponseFromJSON(json: any): GetWorldCosmBalanceResponse {
  return GetWorldCosmBalanceResponseFromJSONTyped(json, false);
}

export function GetWorldCosmBalanceResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetWorldCosmBalanceResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'data': GetWorldCosmBalanceResponseDataFromJSON(json['data']),
  };
}

export function GetWorldCosmBalanceResponseToJSON(value?: GetWorldCosmBalanceResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'data': GetWorldCosmBalanceResponseDataToJSON(value.data),
  };
}

