import { exists, mapValues } from '../../runtime.ts';
import {
  GetMarketMetalSpotHistoryResponseDataPoints,
  GetMarketMetalSpotHistoryResponseDataPointsFromJSON,
  GetMarketMetalSpotHistoryResponseDataPointsFromJSONTyped,
  GetMarketMetalSpotHistoryResponseDataPointsToJSON,
} from './GetMarketMetalSpotHistoryResponseDataPoints.ts';

export interface GetMarketMetalSpotHistoryResponseData {
  metal: GetMarketMetalSpotHistoryResponseDataMetalEnum;
  range: GetMarketMetalSpotHistoryResponseDataRangeEnum;
  points: Array<GetMarketMetalSpotHistoryResponseDataPoints>;
}

export enum GetMarketMetalSpotHistoryResponseDataMetalEnum {
  Gold = 'gold',
  Silver = 'silver',
  Platinum = 'platinum',
  Palladium = 'palladium'
}/**
*/
export enum GetMarketMetalSpotHistoryResponseDataRangeEnum {
  _7d = '7d',
  _30d = '30d',
  _1d = '1d',
  _1y = '1y'
}

export function GetMarketMetalSpotHistoryResponseDataFromJSON(json: any): GetMarketMetalSpotHistoryResponseData {
  return GetMarketMetalSpotHistoryResponseDataFromJSONTyped(json, false);
}

export function GetMarketMetalSpotHistoryResponseDataFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetMarketMetalSpotHistoryResponseData {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'metal': json['metal'],
    'range': json['range'],
    'points': ((json['points'] as Array<any>).map(GetMarketMetalSpotHistoryResponseDataPointsFromJSON)),
  };
}

export function GetMarketMetalSpotHistoryResponseDataToJSON(value?: GetMarketMetalSpotHistoryResponseData | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'metal': value.metal,
    'range': value.range,
    'points': ((value.points as Array<any>).map(GetMarketMetalSpotHistoryResponseDataPointsToJSON)),
  };
}

