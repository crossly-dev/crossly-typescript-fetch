import { exists, mapValues } from '../../runtime.ts';
import {
  GetInventoryStockCountVarianceResponseData,
  GetInventoryStockCountVarianceResponseDataFromJSON,
  GetInventoryStockCountVarianceResponseDataFromJSONTyped,
  GetInventoryStockCountVarianceResponseDataToJSON,
} from './GetInventoryStockCountVarianceResponseData.ts';

export interface GetInventoryStockCountVarianceResponse {
  data: GetInventoryStockCountVarianceResponseData;
}

export function GetInventoryStockCountVarianceResponseFromJSON(json: any): GetInventoryStockCountVarianceResponse {
  return GetInventoryStockCountVarianceResponseFromJSONTyped(json, false);
}

export function GetInventoryStockCountVarianceResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetInventoryStockCountVarianceResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'data': GetInventoryStockCountVarianceResponseDataFromJSON(json['data']),
  };
}

export function GetInventoryStockCountVarianceResponseToJSON(value?: GetInventoryStockCountVarianceResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'data': GetInventoryStockCountVarianceResponseDataToJSON(value.data),
  };
}

