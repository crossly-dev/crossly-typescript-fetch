import { exists, mapValues } from '../../runtime.ts';
/**
 * Totals the UI shows without recomputing over the payload.
 */
export interface GetSpatialSceneResponseDataStats {
  itemCount: number;
  capitalCents: number;
  staleCount: number;
  unplaced: number;
}

export function GetSpatialSceneResponseDataStatsFromJSON(json: any): GetSpatialSceneResponseDataStats {
  return GetSpatialSceneResponseDataStatsFromJSONTyped(json, false);
}

export function GetSpatialSceneResponseDataStatsFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetSpatialSceneResponseDataStats {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'itemCount': json['itemCount'],
    'capitalCents': json['capitalCents'],
    'staleCount': json['staleCount'],
    'unplaced': json['unplaced'],
  };
}

export function GetSpatialSceneResponseDataStatsToJSON(value?: GetSpatialSceneResponseDataStats | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'itemCount': value.itemCount,
    'capitalCents': value.capitalCents,
    'staleCount': value.staleCount,
    'unplaced': value.unplaced,
  };
}

