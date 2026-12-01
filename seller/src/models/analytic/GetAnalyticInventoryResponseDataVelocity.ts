import { exists, mapValues } from '../../runtime.ts';
import {
  GetAnalyticInventoryResponseDataVelocityPoints,
  GetAnalyticInventoryResponseDataVelocityPointsFromJSON,
  GetAnalyticInventoryResponseDataVelocityPointsFromJSONTyped,
  GetAnalyticInventoryResponseDataVelocityPointsToJSON,
} from './GetAnalyticInventoryResponseDataVelocityPoints.ts';

export interface GetAnalyticInventoryResponseDataVelocity {
  points: Array<GetAnalyticInventoryResponseDataVelocityPoints>;
}

export function GetAnalyticInventoryResponseDataVelocityFromJSON(json: any): GetAnalyticInventoryResponseDataVelocity {
  return GetAnalyticInventoryResponseDataVelocityFromJSONTyped(json, false);
}

export function GetAnalyticInventoryResponseDataVelocityFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetAnalyticInventoryResponseDataVelocity {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'points': ((json['points'] as Array<any>).map(GetAnalyticInventoryResponseDataVelocityPointsFromJSON)),
  };
}

export function GetAnalyticInventoryResponseDataVelocityToJSON(value?: GetAnalyticInventoryResponseDataVelocity | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'points': ((value.points as Array<any>).map(GetAnalyticInventoryResponseDataVelocityPointsToJSON)),
  };
}

