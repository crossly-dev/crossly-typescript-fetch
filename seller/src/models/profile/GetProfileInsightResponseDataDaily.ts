import { exists, mapValues } from '../../runtime.ts';
export interface GetProfileInsightResponseDataDaily {
  day: string;
  views: number;
  shares: number;
  unfurls: number;
}

export function GetProfileInsightResponseDataDailyFromJSON(json: any): GetProfileInsightResponseDataDaily {
  return GetProfileInsightResponseDataDailyFromJSONTyped(json, false);
}

export function GetProfileInsightResponseDataDailyFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetProfileInsightResponseDataDaily {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'day': json['day'],
    'views': json['views'],
    'shares': json['shares'],
    'unfurls': json['unfurls'],
  };
}

export function GetProfileInsightResponseDataDailyToJSON(value?: GetProfileInsightResponseDataDaily | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'day': value.day,
    'views': value.views,
    'shares': value.shares,
    'unfurls': value.unfurls,
  };
}

