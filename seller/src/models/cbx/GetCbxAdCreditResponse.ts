import { exists, mapValues } from '../../runtime.ts';
import {
  GetCbxAdCreditResponseData,
  GetCbxAdCreditResponseDataFromJSON,
  GetCbxAdCreditResponseDataFromJSONTyped,
  GetCbxAdCreditResponseDataToJSON,
} from './GetCbxAdCreditResponseData.ts';

export interface GetCbxAdCreditResponse {
  data: GetCbxAdCreditResponseData;
}

export function GetCbxAdCreditResponseFromJSON(json: any): GetCbxAdCreditResponse {
  return GetCbxAdCreditResponseFromJSONTyped(json, false);
}

export function GetCbxAdCreditResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetCbxAdCreditResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'data': GetCbxAdCreditResponseDataFromJSON(json['data']),
  };
}

export function GetCbxAdCreditResponseToJSON(value?: GetCbxAdCreditResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'data': GetCbxAdCreditResponseDataToJSON(value.data),
  };
}

