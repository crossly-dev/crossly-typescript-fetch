import { exists, mapValues } from '../../runtime.ts';
export interface GetBuyerPriceGuideResponseData {
  count: number;
  medianCents?: number | null;
  p25Cents?: number | null;
  p75Cents?: number | null;
  byMonth: Array<{ [key: string]: any; }>;
  recent: Array<{ [key: string]: any; }>;
}

export function GetBuyerPriceGuideResponseDataFromJSON(json: any): GetBuyerPriceGuideResponseData {
  return GetBuyerPriceGuideResponseDataFromJSONTyped(json, false);
}

export function GetBuyerPriceGuideResponseDataFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetBuyerPriceGuideResponseData {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'count': json['count'],
    'medianCents': !exists(json, 'medianCents') ? undefined : json['medianCents'],
    'p25Cents': !exists(json, 'p25Cents') ? undefined : json['p25Cents'],
    'p75Cents': !exists(json, 'p75Cents') ? undefined : json['p75Cents'],
    'byMonth': json['byMonth'],
    'recent': json['recent'],
  };
}

export function GetBuyerPriceGuideResponseDataToJSON(value?: GetBuyerPriceGuideResponseData | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'count': value.count,
    'medianCents': value.medianCents,
    'p25Cents': value.p25Cents,
    'p75Cents': value.p75Cents,
    'byMonth': value.byMonth,
    'recent': value.recent,
  };
}

