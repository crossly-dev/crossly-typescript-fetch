import { exists, mapValues } from '../../runtime.ts';
import {
  GetPayoutWalletResponseData,
  GetPayoutWalletResponseDataFromJSON,
  GetPayoutWalletResponseDataFromJSONTyped,
  GetPayoutWalletResponseDataToJSON,
} from './GetPayoutWalletResponseData.ts';

export interface GetPayoutWalletResponse {
  data: GetPayoutWalletResponseData;
}

export function GetPayoutWalletResponseFromJSON(json: any): GetPayoutWalletResponse {
  return GetPayoutWalletResponseFromJSONTyped(json, false);
}

export function GetPayoutWalletResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetPayoutWalletResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'data': GetPayoutWalletResponseDataFromJSON(json['data']),
  };
}

export function GetPayoutWalletResponseToJSON(value?: GetPayoutWalletResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'data': GetPayoutWalletResponseDataToJSON(value.data),
  };
}

