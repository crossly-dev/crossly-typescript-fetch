import { exists, mapValues } from '../../runtime.ts';
export interface AnalyticExperimentResponseDataDaily {
  date: string;
  armId: string;
  views?: number | null;
  favorites?: number | null;
  offers: number;
}

export function AnalyticExperimentResponseDataDailyFromJSON(json: any): AnalyticExperimentResponseDataDaily {
  return AnalyticExperimentResponseDataDailyFromJSONTyped(json, false);
}

export function AnalyticExperimentResponseDataDailyFromJSONTyped(json: any, ignoreDiscriminator: boolean): AnalyticExperimentResponseDataDaily {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'date': json['date'],
    'armId': json['armId'],
    'views': !exists(json, 'views') ? undefined : json['views'],
    'favorites': !exists(json, 'favorites') ? undefined : json['favorites'],
    'offers': json['offers'],
  };
}

export function AnalyticExperimentResponseDataDailyToJSON(value?: AnalyticExperimentResponseDataDaily | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'date': value.date,
    'armId': value.armId,
    'views': value.views,
    'favorites': value.favorites,
    'offers': value.offers,
  };
}

