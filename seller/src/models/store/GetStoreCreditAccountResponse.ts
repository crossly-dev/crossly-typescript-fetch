import { exists, mapValues } from '../../runtime.ts';
import {
  GetStoreCreditAccountResponseData,
  GetStoreCreditAccountResponseDataFromJSON,
  GetStoreCreditAccountResponseDataFromJSONTyped,
  GetStoreCreditAccountResponseDataToJSON,
} from './GetStoreCreditAccountResponseData.ts';

export interface GetStoreCreditAccountResponse {
  data: GetStoreCreditAccountResponseData;
}

export function GetStoreCreditAccountResponseFromJSON(json: any): GetStoreCreditAccountResponse {
  return GetStoreCreditAccountResponseFromJSONTyped(json, false);
}

export function GetStoreCreditAccountResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetStoreCreditAccountResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'data': GetStoreCreditAccountResponseDataFromJSON(json['data']),
  };
}

export function GetStoreCreditAccountResponseToJSON(value?: GetStoreCreditAccountResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'data': GetStoreCreditAccountResponseDataToJSON(value.data),
  };
}

