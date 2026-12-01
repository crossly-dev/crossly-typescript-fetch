import { exists, mapValues } from '../../runtime.ts';
export interface ListProfileStatsItemSeries {
  t: string;
  v: number;
}

export function ListProfileStatsItemSeriesFromJSON(json: any): ListProfileStatsItemSeries {
  return ListProfileStatsItemSeriesFromJSONTyped(json, false);
}

export function ListProfileStatsItemSeriesFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListProfileStatsItemSeries {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    't': json['t'],
    'v': json['v'],
  };
}

export function ListProfileStatsItemSeriesToJSON(value?: ListProfileStatsItemSeries | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    't': value.t,
    'v': value.v,
  };
}

