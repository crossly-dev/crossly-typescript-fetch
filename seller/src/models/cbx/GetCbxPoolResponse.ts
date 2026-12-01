import { exists, mapValues } from '../../runtime.ts';
import {
  GetCbxPoolResponseData,
  GetCbxPoolResponseDataFromJSON,
  GetCbxPoolResponseDataFromJSONTyped,
  GetCbxPoolResponseDataToJSON,
} from './GetCbxPoolResponseData.ts';

export interface GetCbxPoolResponse {
  data: GetCbxPoolResponseData;
}

export function GetCbxPoolResponseFromJSON(json: any): GetCbxPoolResponse {
  return GetCbxPoolResponseFromJSONTyped(json, false);
}

export function GetCbxPoolResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetCbxPoolResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'data': GetCbxPoolResponseDataFromJSON(json['data']),
  };
}

export function GetCbxPoolResponseToJSON(value?: GetCbxPoolResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'data': GetCbxPoolResponseDataToJSON(value.data),
  };
}

