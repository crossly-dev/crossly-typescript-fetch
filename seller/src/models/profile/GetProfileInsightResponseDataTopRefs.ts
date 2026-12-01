import { exists, mapValues } from '../../runtime.ts';
export interface GetProfileInsightResponseDataTopRefs {
  ref: string;
  views: number;
  shares: number;
  unfurls: number;
}

export function GetProfileInsightResponseDataTopRefsFromJSON(json: any): GetProfileInsightResponseDataTopRefs {
  return GetProfileInsightResponseDataTopRefsFromJSONTyped(json, false);
}

export function GetProfileInsightResponseDataTopRefsFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetProfileInsightResponseDataTopRefs {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'ref': json['ref'],
    'views': json['views'],
    'shares': json['shares'],
    'unfurls': json['unfurls'],
  };
}

export function GetProfileInsightResponseDataTopRefsToJSON(value?: GetProfileInsightResponseDataTopRefs | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'ref': value.ref,
    'views': value.views,
    'shares': value.shares,
    'unfurls': value.unfurls,
  };
}

