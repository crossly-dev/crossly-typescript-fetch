import { exists, mapValues } from '../../runtime.ts';
import {
  GetStoreCreditCustomerByHandleResponseData,
  GetStoreCreditCustomerByHandleResponseDataFromJSON,
  GetStoreCreditCustomerByHandleResponseDataFromJSONTyped,
  GetStoreCreditCustomerByHandleResponseDataToJSON,
} from './GetStoreCreditCustomerByHandleResponseData.ts';

export interface GetStoreCreditCustomerByHandleResponse {
  data: GetStoreCreditCustomerByHandleResponseData;
}

export function GetStoreCreditCustomerByHandleResponseFromJSON(json: any): GetStoreCreditCustomerByHandleResponse {
  return GetStoreCreditCustomerByHandleResponseFromJSONTyped(json, false);
}

export function GetStoreCreditCustomerByHandleResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetStoreCreditCustomerByHandleResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'data': GetStoreCreditCustomerByHandleResponseDataFromJSON(json['data']),
  };
}

export function GetStoreCreditCustomerByHandleResponseToJSON(value?: GetStoreCreditCustomerByHandleResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'data': GetStoreCreditCustomerByHandleResponseDataToJSON(value.data),
  };
}

