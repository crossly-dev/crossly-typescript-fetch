import { exists, mapValues } from '../../runtime.ts';
import {
  GetWeb3StoreWalletNftResponseData,
  GetWeb3StoreWalletNftResponseDataFromJSON,
  GetWeb3StoreWalletNftResponseDataFromJSONTyped,
  GetWeb3StoreWalletNftResponseDataToJSON,
} from './GetWeb3StoreWalletNftResponseData.ts';

export interface GetWeb3StoreWalletNftResponse {
  data: GetWeb3StoreWalletNftResponseData;
}

export function GetWeb3StoreWalletNftResponseFromJSON(json: any): GetWeb3StoreWalletNftResponse {
  return GetWeb3StoreWalletNftResponseFromJSONTyped(json, false);
}

export function GetWeb3StoreWalletNftResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetWeb3StoreWalletNftResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'data': GetWeb3StoreWalletNftResponseDataFromJSON(json['data']),
  };
}

export function GetWeb3StoreWalletNftResponseToJSON(value?: GetWeb3StoreWalletNftResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'data': GetWeb3StoreWalletNftResponseDataToJSON(value.data),
  };
}

