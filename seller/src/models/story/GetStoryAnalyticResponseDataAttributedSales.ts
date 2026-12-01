import { exists, mapValues } from '../../runtime.ts';
export interface GetStoryAnalyticResponseDataAttributedSales {
  count: number;
  grossCents: number;
}

export function GetStoryAnalyticResponseDataAttributedSalesFromJSON(json: any): GetStoryAnalyticResponseDataAttributedSales {
  return GetStoryAnalyticResponseDataAttributedSalesFromJSONTyped(json, false);
}

export function GetStoryAnalyticResponseDataAttributedSalesFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetStoryAnalyticResponseDataAttributedSales {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'count': json['count'],
    'grossCents': json['grossCents'],
  };
}

export function GetStoryAnalyticResponseDataAttributedSalesToJSON(value?: GetStoryAnalyticResponseDataAttributedSales | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'count': value.count,
    'grossCents': value.grossCents,
  };
}

