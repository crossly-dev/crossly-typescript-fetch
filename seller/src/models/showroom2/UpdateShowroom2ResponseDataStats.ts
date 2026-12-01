import { exists, mapValues } from '../../runtime.ts';
export interface UpdateShowroom2ResponseDataStats {
  itemCount: number;
  pinned: number;
  capacity: number;
}

export function UpdateShowroom2ResponseDataStatsFromJSON(json: any): UpdateShowroom2ResponseDataStats {
  return UpdateShowroom2ResponseDataStatsFromJSONTyped(json, false);
}

export function UpdateShowroom2ResponseDataStatsFromJSONTyped(json: any, ignoreDiscriminator: boolean): UpdateShowroom2ResponseDataStats {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'itemCount': json['itemCount'],
    'pinned': json['pinned'],
    'capacity': json['capacity'],
  };
}

export function UpdateShowroom2ResponseDataStatsToJSON(value?: UpdateShowroom2ResponseDataStats | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'itemCount': value.itemCount,
    'pinned': value.pinned,
    'capacity': value.capacity,
  };
}

