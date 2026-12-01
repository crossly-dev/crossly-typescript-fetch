import { exists, mapValues } from '../../runtime.ts';
export interface ListProfileStatsItemDisplayBand {
  min: number;
  max?: number | null;
}

export function ListProfileStatsItemDisplayBandFromJSON(json: any): ListProfileStatsItemDisplayBand {
  return ListProfileStatsItemDisplayBandFromJSONTyped(json, false);
}

export function ListProfileStatsItemDisplayBandFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListProfileStatsItemDisplayBand {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'min': json['min'],
    'max': !exists(json, 'max') ? undefined : json['max'],
  };
}

export function ListProfileStatsItemDisplayBandToJSON(value?: ListProfileStatsItemDisplayBand | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'min': value.min,
    'max': value.max,
  };
}

