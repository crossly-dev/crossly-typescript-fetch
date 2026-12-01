import { exists, mapValues } from '../../runtime.ts';
export interface GetWorldConventionStatusPageResponseSales {
  count: number;
  grossCents: number;
  shareCents: number;
}

export function GetWorldConventionStatusPageResponseSalesFromJSON(json: any): GetWorldConventionStatusPageResponseSales {
  return GetWorldConventionStatusPageResponseSalesFromJSONTyped(json, false);
}

export function GetWorldConventionStatusPageResponseSalesFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetWorldConventionStatusPageResponseSales {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'count': json['count'],
    'grossCents': json['grossCents'],
    'shareCents': json['shareCents'],
  };
}

export function GetWorldConventionStatusPageResponseSalesToJSON(value?: GetWorldConventionStatusPageResponseSales | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'count': value.count,
    'grossCents': value.grossCents,
    'shareCents': value.shareCents,
  };
}

