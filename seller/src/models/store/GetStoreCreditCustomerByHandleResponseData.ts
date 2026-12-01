import { exists, mapValues } from '../../runtime.ts';
import {
  GetStoreCreditCustomerByHandleResponseDataAccount,
  GetStoreCreditCustomerByHandleResponseDataAccountFromJSON,
  GetStoreCreditCustomerByHandleResponseDataAccountFromJSONTyped,
  GetStoreCreditCustomerByHandleResponseDataAccountToJSON,
} from './GetStoreCreditCustomerByHandleResponseDataAccount.ts';

export interface GetStoreCreditCustomerByHandleResponseData {
  buyerId?: string | null;
  account?: GetStoreCreditCustomerByHandleResponseDataAccount | null;
}

export function GetStoreCreditCustomerByHandleResponseDataFromJSON(json: any): GetStoreCreditCustomerByHandleResponseData {
  return GetStoreCreditCustomerByHandleResponseDataFromJSONTyped(json, false);
}

export function GetStoreCreditCustomerByHandleResponseDataFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetStoreCreditCustomerByHandleResponseData {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'buyerId': !exists(json, 'buyerId') ? undefined : json['buyerId'],
    'account': !exists(json, 'account') ? undefined : GetStoreCreditCustomerByHandleResponseDataAccountFromJSON(json['account']),
  };
}

export function GetStoreCreditCustomerByHandleResponseDataToJSON(value?: GetStoreCreditCustomerByHandleResponseData | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'buyerId': value.buyerId,
    'account': GetStoreCreditCustomerByHandleResponseDataAccountToJSON(value.account),
  };
}

