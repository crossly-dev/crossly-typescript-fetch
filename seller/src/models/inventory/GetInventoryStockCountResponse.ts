import { exists, mapValues } from '../../runtime.ts';
import {
  GetInventoryStockCountResponseData,
  GetInventoryStockCountResponseDataFromJSON,
  GetInventoryStockCountResponseDataFromJSONTyped,
  GetInventoryStockCountResponseDataToJSON,
} from './GetInventoryStockCountResponseData.ts';

export interface GetInventoryStockCountResponse {
  data: GetInventoryStockCountResponseData;
}

export function GetInventoryStockCountResponseFromJSON(json: any): GetInventoryStockCountResponse {
  return GetInventoryStockCountResponseFromJSONTyped(json, false);
}

export function GetInventoryStockCountResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetInventoryStockCountResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'data': GetInventoryStockCountResponseDataFromJSON(json['data']),
  };
}

export function GetInventoryStockCountResponseToJSON(value?: GetInventoryStockCountResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'data': GetInventoryStockCountResponseDataToJSON(value.data),
  };
}

