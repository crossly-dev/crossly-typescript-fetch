import { exists, mapValues } from '../../runtime.ts';
import {
  GetCbxRevenueResponseData,
  GetCbxRevenueResponseDataFromJSON,
  GetCbxRevenueResponseDataFromJSONTyped,
  GetCbxRevenueResponseDataToJSON,
} from './GetCbxRevenueResponseData.ts';

export interface GetCbxRevenueResponse {
  data: GetCbxRevenueResponseData;
}

export function GetCbxRevenueResponseFromJSON(json: any): GetCbxRevenueResponse {
  return GetCbxRevenueResponseFromJSONTyped(json, false);
}

export function GetCbxRevenueResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetCbxRevenueResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'data': GetCbxRevenueResponseDataFromJSON(json['data']),
  };
}

export function GetCbxRevenueResponseToJSON(value?: GetCbxRevenueResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'data': GetCbxRevenueResponseDataToJSON(value.data),
  };
}

