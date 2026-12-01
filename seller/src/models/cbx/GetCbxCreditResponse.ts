import { exists, mapValues } from '../../runtime.ts';
import {
  GetCbxCreditResponseData,
  GetCbxCreditResponseDataFromJSON,
  GetCbxCreditResponseDataFromJSONTyped,
  GetCbxCreditResponseDataToJSON,
} from './GetCbxCreditResponseData.ts';

export interface GetCbxCreditResponse {
  data: GetCbxCreditResponseData;
}

export function GetCbxCreditResponseFromJSON(json: any): GetCbxCreditResponse {
  return GetCbxCreditResponseFromJSONTyped(json, false);
}

export function GetCbxCreditResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetCbxCreditResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'data': GetCbxCreditResponseDataFromJSON(json['data']),
  };
}

export function GetCbxCreditResponseToJSON(value?: GetCbxCreditResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'data': GetCbxCreditResponseDataToJSON(value.data),
  };
}

