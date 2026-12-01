import { exists, mapValues } from '../../runtime.ts';
import {
  GetAnalyticInventoryResponseData,
  GetAnalyticInventoryResponseDataFromJSON,
  GetAnalyticInventoryResponseDataFromJSONTyped,
  GetAnalyticInventoryResponseDataToJSON,
} from './GetAnalyticInventoryResponseData.ts';

export interface GetAnalyticInventoryResponse {
  data: GetAnalyticInventoryResponseData;
}

export function GetAnalyticInventoryResponseFromJSON(json: any): GetAnalyticInventoryResponse {
  return GetAnalyticInventoryResponseFromJSONTyped(json, false);
}

export function GetAnalyticInventoryResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetAnalyticInventoryResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'data': GetAnalyticInventoryResponseDataFromJSON(json['data']),
  };
}

export function GetAnalyticInventoryResponseToJSON(value?: GetAnalyticInventoryResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'data': GetAnalyticInventoryResponseDataToJSON(value.data),
  };
}

