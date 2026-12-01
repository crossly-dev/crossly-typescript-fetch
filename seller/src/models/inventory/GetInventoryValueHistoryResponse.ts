import { exists, mapValues } from '../../runtime.ts';
import {
  GetInventoryValueHistoryResponseData,
  GetInventoryValueHistoryResponseDataFromJSON,
  GetInventoryValueHistoryResponseDataFromJSONTyped,
  GetInventoryValueHistoryResponseDataToJSON,
} from './GetInventoryValueHistoryResponseData.ts';

export interface GetInventoryValueHistoryResponse {
  data: GetInventoryValueHistoryResponseData;
}

export function GetInventoryValueHistoryResponseFromJSON(json: any): GetInventoryValueHistoryResponse {
  return GetInventoryValueHistoryResponseFromJSONTyped(json, false);
}

export function GetInventoryValueHistoryResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetInventoryValueHistoryResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'data': GetInventoryValueHistoryResponseDataFromJSON(json['data']),
  };
}

export function GetInventoryValueHistoryResponseToJSON(value?: GetInventoryValueHistoryResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'data': GetInventoryValueHistoryResponseDataToJSON(value.data),
  };
}

