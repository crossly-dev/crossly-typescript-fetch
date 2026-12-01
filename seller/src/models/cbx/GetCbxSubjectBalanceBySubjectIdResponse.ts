import { exists, mapValues } from '../../runtime.ts';
import {
  GetCbxSubjectBalanceBySubjectIdResponseData,
  GetCbxSubjectBalanceBySubjectIdResponseDataFromJSON,
  GetCbxSubjectBalanceBySubjectIdResponseDataFromJSONTyped,
  GetCbxSubjectBalanceBySubjectIdResponseDataToJSON,
} from './GetCbxSubjectBalanceBySubjectIdResponseData.ts';

export interface GetCbxSubjectBalanceBySubjectIdResponse {
  data: GetCbxSubjectBalanceBySubjectIdResponseData;
}

export function GetCbxSubjectBalanceBySubjectIdResponseFromJSON(json: any): GetCbxSubjectBalanceBySubjectIdResponse {
  return GetCbxSubjectBalanceBySubjectIdResponseFromJSONTyped(json, false);
}

export function GetCbxSubjectBalanceBySubjectIdResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetCbxSubjectBalanceBySubjectIdResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'data': GetCbxSubjectBalanceBySubjectIdResponseDataFromJSON(json['data']),
  };
}

export function GetCbxSubjectBalanceBySubjectIdResponseToJSON(value?: GetCbxSubjectBalanceBySubjectIdResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'data': GetCbxSubjectBalanceBySubjectIdResponseDataToJSON(value.data),
  };
}

