import { exists, mapValues } from '../../runtime.ts';
import {
  GetWeb3BalanceResponseData,
  GetWeb3BalanceResponseDataFromJSON,
  GetWeb3BalanceResponseDataFromJSONTyped,
  GetWeb3BalanceResponseDataToJSON,
} from './GetWeb3BalanceResponseData.ts';

export interface GetWeb3BalanceResponse {
  data: GetWeb3BalanceResponseData;
}

export function GetWeb3BalanceResponseFromJSON(json: any): GetWeb3BalanceResponse {
  return GetWeb3BalanceResponseFromJSONTyped(json, false);
}

export function GetWeb3BalanceResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetWeb3BalanceResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'data': GetWeb3BalanceResponseDataFromJSON(json['data']),
  };
}

export function GetWeb3BalanceResponseToJSON(value?: GetWeb3BalanceResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'data': GetWeb3BalanceResponseDataToJSON(value.data),
  };
}

