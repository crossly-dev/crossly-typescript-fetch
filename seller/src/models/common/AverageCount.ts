import { exists, mapValues } from '../../runtime.ts';
/**
 * 1172 ratings: average stars (null before the first) and how many.
 */
export interface AverageCount {
  average?: number | null;
  count: number;
}

export function AverageCountFromJSON(json: any): AverageCount {
  return AverageCountFromJSONTyped(json, false);
}

export function AverageCountFromJSONTyped(json: any, ignoreDiscriminator: boolean): AverageCount {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'average': !exists(json, 'average') ? undefined : json['average'],
    'count': json['count'],
  };
}

export function AverageCountToJSON(value?: AverageCount | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'average': value.average,
    'count': value.count,
  };
}

