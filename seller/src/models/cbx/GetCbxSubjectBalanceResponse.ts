import { exists, mapValues } from '../../runtime.ts';
import {
  GetCbxSubjectBalanceResponseData,
  GetCbxSubjectBalanceResponseDataFromJSON,
  GetCbxSubjectBalanceResponseDataFromJSONTyped,
  GetCbxSubjectBalanceResponseDataToJSON,
} from './GetCbxSubjectBalanceResponseData.ts';

export interface GetCbxSubjectBalanceResponse {
  data: GetCbxSubjectBalanceResponseData;
}

export function GetCbxSubjectBalanceResponseFromJSON(json: any): GetCbxSubjectBalanceResponse {
  return GetCbxSubjectBalanceResponseFromJSONTyped(json, false);
}

export function GetCbxSubjectBalanceResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetCbxSubjectBalanceResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'data': GetCbxSubjectBalanceResponseDataFromJSON(json['data']),
  };
}

export function GetCbxSubjectBalanceResponseToJSON(value?: GetCbxSubjectBalanceResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'data': GetCbxSubjectBalanceResponseDataToJSON(value.data),
  };
}

