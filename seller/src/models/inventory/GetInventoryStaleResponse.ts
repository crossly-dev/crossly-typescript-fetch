import { exists, mapValues } from '../../runtime.ts';
import {
  GetInventoryStaleResponseData,
  GetInventoryStaleResponseDataFromJSON,
  GetInventoryStaleResponseDataFromJSONTyped,
  GetInventoryStaleResponseDataToJSON,
} from './GetInventoryStaleResponseData.ts';

export interface GetInventoryStaleResponse {
  data: GetInventoryStaleResponseData;
}

export function GetInventoryStaleResponseFromJSON(json: any): GetInventoryStaleResponse {
  return GetInventoryStaleResponseFromJSONTyped(json, false);
}

export function GetInventoryStaleResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetInventoryStaleResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'data': GetInventoryStaleResponseDataFromJSON(json['data']),
  };
}

export function GetInventoryStaleResponseToJSON(value?: GetInventoryStaleResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'data': GetInventoryStaleResponseDataToJSON(value.data),
  };
}

