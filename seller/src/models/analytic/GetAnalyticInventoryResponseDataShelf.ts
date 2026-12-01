import { exists, mapValues } from '../../runtime.ts';
import {
  GetAnalyticInventoryResponseDataShelfPoints,
  GetAnalyticInventoryResponseDataShelfPointsFromJSON,
  GetAnalyticInventoryResponseDataShelfPointsFromJSONTyped,
  GetAnalyticInventoryResponseDataShelfPointsToJSON,
} from './GetAnalyticInventoryResponseDataShelfPoints.ts';

export interface GetAnalyticInventoryResponseDataShelf {
  points: Array<GetAnalyticInventoryResponseDataShelfPoints>;
  since?: string | null;
}

export function GetAnalyticInventoryResponseDataShelfFromJSON(json: any): GetAnalyticInventoryResponseDataShelf {
  return GetAnalyticInventoryResponseDataShelfFromJSONTyped(json, false);
}

export function GetAnalyticInventoryResponseDataShelfFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetAnalyticInventoryResponseDataShelf {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'points': ((json['points'] as Array<any>).map(GetAnalyticInventoryResponseDataShelfPointsFromJSON)),
    'since': !exists(json, 'since') ? undefined : json['since'],
  };
}

export function GetAnalyticInventoryResponseDataShelfToJSON(value?: GetAnalyticInventoryResponseDataShelf | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'points': ((value.points as Array<any>).map(GetAnalyticInventoryResponseDataShelfPointsToJSON)),
    'since': value.since,
  };
}

