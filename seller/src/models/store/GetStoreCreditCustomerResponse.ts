import { exists, mapValues } from '../../runtime.ts';
import {
  GetStoreCreditCustomerByHandleResponseDataAccount,
  GetStoreCreditCustomerByHandleResponseDataAccountFromJSON,
  GetStoreCreditCustomerByHandleResponseDataAccountFromJSONTyped,
  GetStoreCreditCustomerByHandleResponseDataAccountToJSON,
} from './GetStoreCreditCustomerByHandleResponseDataAccount.ts';

export interface GetStoreCreditCustomerResponse {
  data?: GetStoreCreditCustomerByHandleResponseDataAccount | null;
}

export function GetStoreCreditCustomerResponseFromJSON(json: any): GetStoreCreditCustomerResponse {
  return GetStoreCreditCustomerResponseFromJSONTyped(json, false);
}

export function GetStoreCreditCustomerResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetStoreCreditCustomerResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'data': !exists(json, 'data') ? undefined : GetStoreCreditCustomerByHandleResponseDataAccountFromJSON(json['data']),
  };
}

export function GetStoreCreditCustomerResponseToJSON(value?: GetStoreCreditCustomerResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'data': GetStoreCreditCustomerByHandleResponseDataAccountToJSON(value.data),
  };
}

