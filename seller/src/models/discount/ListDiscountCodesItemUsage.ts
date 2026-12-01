import { exists, mapValues } from '../../runtime.ts';
export interface ListDiscountCodesItemUsage {
  usesTotal: number;
  givenCents: number;
  buyers: number;
}

export function ListDiscountCodesItemUsageFromJSON(json: any): ListDiscountCodesItemUsage {
  return ListDiscountCodesItemUsageFromJSONTyped(json, false);
}

export function ListDiscountCodesItemUsageFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListDiscountCodesItemUsage {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'usesTotal': json['usesTotal'],
    'givenCents': json['givenCents'],
    'buyers': json['buyers'],
  };
}

export function ListDiscountCodesItemUsageToJSON(value?: ListDiscountCodesItemUsage | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'usesTotal': value.usesTotal,
    'givenCents': value.givenCents,
    'buyers': value.buyers,
  };
}

