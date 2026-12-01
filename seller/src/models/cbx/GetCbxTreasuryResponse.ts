import { exists, mapValues } from '../../runtime.ts';
import {
  GetCbxTreasuryResponseData,
  GetCbxTreasuryResponseDataFromJSON,
  GetCbxTreasuryResponseDataFromJSONTyped,
  GetCbxTreasuryResponseDataToJSON,
} from './GetCbxTreasuryResponseData.ts';

export interface GetCbxTreasuryResponse {
  data: GetCbxTreasuryResponseData;
}

export function GetCbxTreasuryResponseFromJSON(json: any): GetCbxTreasuryResponse {
  return GetCbxTreasuryResponseFromJSONTyped(json, false);
}

export function GetCbxTreasuryResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetCbxTreasuryResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'data': GetCbxTreasuryResponseDataFromJSON(json['data']),
  };
}

export function GetCbxTreasuryResponseToJSON(value?: GetCbxTreasuryResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'data': GetCbxTreasuryResponseDataToJSON(value.data),
  };
}

