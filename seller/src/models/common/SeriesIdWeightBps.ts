import { exists, mapValues } from '../../runtime.ts';
export interface SeriesIdWeightBps {
  seriesId: string;
  weightBps: number;
}

export function SeriesIdWeightBpsFromJSON(json: any): SeriesIdWeightBps {
  return SeriesIdWeightBpsFromJSONTyped(json, false);
}

export function SeriesIdWeightBpsFromJSONTyped(json: any, ignoreDiscriminator: boolean): SeriesIdWeightBps {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'seriesId': json['seriesId'],
    'weightBps': json['weightBps'],
  };
}

export function SeriesIdWeightBpsToJSON(value?: SeriesIdWeightBps | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'seriesId': value.seriesId,
    'weightBps': value.weightBps,
  };
}

