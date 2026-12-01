import { exists, mapValues } from '../../runtime.ts';
export interface ListStallMineItemStats {
  sales: number;
  visits: number;
  offers: number;
}

export function ListStallMineItemStatsFromJSON(json: any): ListStallMineItemStats {
  return ListStallMineItemStatsFromJSONTyped(json, false);
}

export function ListStallMineItemStatsFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListStallMineItemStats {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'sales': json['sales'],
    'visits': json['visits'],
    'offers': json['offers'],
  };
}

export function ListStallMineItemStatsToJSON(value?: ListStallMineItemStats | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'sales': value.sales,
    'visits': value.visits,
    'offers': value.offers,
  };
}

