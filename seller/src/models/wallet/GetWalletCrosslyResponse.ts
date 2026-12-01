import { exists, mapValues } from '../../runtime.ts';
import {
  GetWalletCrosslyResponseData,
  GetWalletCrosslyResponseDataFromJSON,
  GetWalletCrosslyResponseDataFromJSONTyped,
  GetWalletCrosslyResponseDataToJSON,
} from './GetWalletCrosslyResponseData.ts';

export interface GetWalletCrosslyResponse {
  data: GetWalletCrosslyResponseData;
}

export function GetWalletCrosslyResponseFromJSON(json: any): GetWalletCrosslyResponse {
  return GetWalletCrosslyResponseFromJSONTyped(json, false);
}

export function GetWalletCrosslyResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetWalletCrosslyResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'data': GetWalletCrosslyResponseDataFromJSON(json['data']),
  };
}

export function GetWalletCrosslyResponseToJSON(value?: GetWalletCrosslyResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'data': GetWalletCrosslyResponseDataToJSON(value.data),
  };
}

