import { exists, mapValues } from '../../runtime.ts';
import {
  GetCbxClaimResponseData,
  GetCbxClaimResponseDataFromJSON,
  GetCbxClaimResponseDataFromJSONTyped,
  GetCbxClaimResponseDataToJSON,
} from './GetCbxClaimResponseData.ts';

export interface GetCbxClaimResponse {
  data: GetCbxClaimResponseData;
}

export function GetCbxClaimResponseFromJSON(json: any): GetCbxClaimResponse {
  return GetCbxClaimResponseFromJSONTyped(json, false);
}

export function GetCbxClaimResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetCbxClaimResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'data': GetCbxClaimResponseDataFromJSON(json['data']),
  };
}

export function GetCbxClaimResponseToJSON(value?: GetCbxClaimResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'data': GetCbxClaimResponseDataToJSON(value.data),
  };
}

