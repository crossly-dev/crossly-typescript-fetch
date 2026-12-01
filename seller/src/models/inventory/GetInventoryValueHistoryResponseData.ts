import { exists, mapValues } from '../../runtime.ts';
import {
  GetInventoryValueHistoryResponseDataPoints,
  GetInventoryValueHistoryResponseDataPointsFromJSON,
  GetInventoryValueHistoryResponseDataPointsFromJSONTyped,
  GetInventoryValueHistoryResponseDataPointsToJSON,
} from './GetInventoryValueHistoryResponseDataPoints.ts';

export interface GetInventoryValueHistoryResponseData {
  points: Array<GetInventoryValueHistoryResponseDataPoints>;
  collectingSince?: string | null;
}

export function GetInventoryValueHistoryResponseDataFromJSON(json: any): GetInventoryValueHistoryResponseData {
  return GetInventoryValueHistoryResponseDataFromJSONTyped(json, false);
}

export function GetInventoryValueHistoryResponseDataFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetInventoryValueHistoryResponseData {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'points': ((json['points'] as Array<any>).map(GetInventoryValueHistoryResponseDataPointsFromJSON)),
    'collectingSince': !exists(json, 'collectingSince') ? undefined : json['collectingSince'],
  };
}

export function GetInventoryValueHistoryResponseDataToJSON(value?: GetInventoryValueHistoryResponseData | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'points': ((value.points as Array<any>).map(GetInventoryValueHistoryResponseDataPointsToJSON)),
    'collectingSince': value.collectingSince,
  };
}

