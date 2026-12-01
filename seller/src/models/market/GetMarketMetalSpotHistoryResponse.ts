import { exists, mapValues } from '../../runtime.ts';
import {
  GetMarketMetalSpotHistoryResponseData,
  GetMarketMetalSpotHistoryResponseDataFromJSON,
  GetMarketMetalSpotHistoryResponseDataFromJSONTyped,
  GetMarketMetalSpotHistoryResponseDataToJSON,
} from './GetMarketMetalSpotHistoryResponseData.ts';

export interface GetMarketMetalSpotHistoryResponse {
  data: GetMarketMetalSpotHistoryResponseData;
}

export function GetMarketMetalSpotHistoryResponseFromJSON(json: any): GetMarketMetalSpotHistoryResponse {
  return GetMarketMetalSpotHistoryResponseFromJSONTyped(json, false);
}

export function GetMarketMetalSpotHistoryResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetMarketMetalSpotHistoryResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'data': GetMarketMetalSpotHistoryResponseDataFromJSON(json['data']),
  };
}

export function GetMarketMetalSpotHistoryResponseToJSON(value?: GetMarketMetalSpotHistoryResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'data': GetMarketMetalSpotHistoryResponseDataToJSON(value.data),
  };
}

