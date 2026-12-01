import { exists, mapValues } from '../../runtime.ts';
import {
  GetWeb3WalletHoldingResponseData,
  GetWeb3WalletHoldingResponseDataFromJSON,
  GetWeb3WalletHoldingResponseDataFromJSONTyped,
  GetWeb3WalletHoldingResponseDataToJSON,
} from './GetWeb3WalletHoldingResponseData.ts';

export interface GetWeb3WalletHoldingResponse {
  data: GetWeb3WalletHoldingResponseData;
}

export function GetWeb3WalletHoldingResponseFromJSON(json: any): GetWeb3WalletHoldingResponse {
  return GetWeb3WalletHoldingResponseFromJSONTyped(json, false);
}

export function GetWeb3WalletHoldingResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetWeb3WalletHoldingResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'data': GetWeb3WalletHoldingResponseDataFromJSON(json['data']),
  };
}

export function GetWeb3WalletHoldingResponseToJSON(value?: GetWeb3WalletHoldingResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'data': GetWeb3WalletHoldingResponseDataToJSON(value.data),
  };
}

