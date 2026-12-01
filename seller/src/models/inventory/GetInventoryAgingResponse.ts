import { exists, mapValues } from '../../runtime.ts';
import {
  GetInventoryAgingResponseData,
  GetInventoryAgingResponseDataFromJSON,
  GetInventoryAgingResponseDataFromJSONTyped,
  GetInventoryAgingResponseDataToJSON,
} from './GetInventoryAgingResponseData.ts';

export interface GetInventoryAgingResponse {
  data: GetInventoryAgingResponseData;
}

export function GetInventoryAgingResponseFromJSON(json: any): GetInventoryAgingResponse {
  return GetInventoryAgingResponseFromJSONTyped(json, false);
}

export function GetInventoryAgingResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetInventoryAgingResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'data': GetInventoryAgingResponseDataFromJSON(json['data']),
  };
}

export function GetInventoryAgingResponseToJSON(value?: GetInventoryAgingResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'data': GetInventoryAgingResponseDataToJSON(value.data),
  };
}

