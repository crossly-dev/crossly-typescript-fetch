import { exists, mapValues } from '../../runtime.ts';
import {
  GetInventorySellThroughResponseData,
  GetInventorySellThroughResponseDataFromJSON,
  GetInventorySellThroughResponseDataFromJSONTyped,
  GetInventorySellThroughResponseDataToJSON,
} from './GetInventorySellThroughResponseData.ts';

export interface GetInventorySellThroughResponse {
  data: GetInventorySellThroughResponseData;
}

export function GetInventorySellThroughResponseFromJSON(json: any): GetInventorySellThroughResponse {
  return GetInventorySellThroughResponseFromJSONTyped(json, false);
}

export function GetInventorySellThroughResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetInventorySellThroughResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'data': GetInventorySellThroughResponseDataFromJSON(json['data']),
  };
}

export function GetInventorySellThroughResponseToJSON(value?: GetInventorySellThroughResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'data': GetInventorySellThroughResponseDataToJSON(value.data),
  };
}

