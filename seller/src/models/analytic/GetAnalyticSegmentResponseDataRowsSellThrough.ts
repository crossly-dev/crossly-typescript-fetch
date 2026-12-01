import { exists, mapValues } from '../../runtime.ts';
export interface GetAnalyticSegmentResponseDataRowsSellThrough {
  window: { [key: string]: any; };
  maturityDays: number;
  rate?: number | null;
  sold: number;
  n: number;
  immature: number;
  prev?: { [key: string]: any; } | null;
  delta: { [key: string]: any; };
}

export function GetAnalyticSegmentResponseDataRowsSellThroughFromJSON(json: any): GetAnalyticSegmentResponseDataRowsSellThrough {
  return GetAnalyticSegmentResponseDataRowsSellThroughFromJSONTyped(json, false);
}

export function GetAnalyticSegmentResponseDataRowsSellThroughFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetAnalyticSegmentResponseDataRowsSellThrough {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'window': json['window'],
    'maturityDays': json['maturityDays'],
    'rate': !exists(json, 'rate') ? undefined : json['rate'],
    'sold': json['sold'],
    'n': json['n'],
    'immature': json['immature'],
    'prev': !exists(json, 'prev') ? undefined : json['prev'],
    'delta': json['delta'],
  };
}

export function GetAnalyticSegmentResponseDataRowsSellThroughToJSON(value?: GetAnalyticSegmentResponseDataRowsSellThrough | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'window': value.window,
    'maturityDays': value.maturityDays,
    'rate': value.rate,
    'sold': value.sold,
    'n': value.n,
    'immature': value.immature,
    'prev': value.prev,
    'delta': value.delta,
  };
}

