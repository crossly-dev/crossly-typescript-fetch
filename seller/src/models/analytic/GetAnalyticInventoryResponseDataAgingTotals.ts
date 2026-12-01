import { exists, mapValues } from '../../runtime.ts';
export interface GetAnalyticInventoryResponseDataAgingTotals {
  items: number;
  units: number;
  costCents: number;
  costKnownItems: number;
  listedValueCents: number;
  marketValueCents?: number | null;
}

export function GetAnalyticInventoryResponseDataAgingTotalsFromJSON(json: any): GetAnalyticInventoryResponseDataAgingTotals {
  return GetAnalyticInventoryResponseDataAgingTotalsFromJSONTyped(json, false);
}

export function GetAnalyticInventoryResponseDataAgingTotalsFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetAnalyticInventoryResponseDataAgingTotals {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'items': json['items'],
    'units': json['units'],
    'costCents': json['costCents'],
    'costKnownItems': json['costKnownItems'],
    'listedValueCents': json['listedValueCents'],
    'marketValueCents': !exists(json, 'marketValueCents') ? undefined : json['marketValueCents'],
  };
}

export function GetAnalyticInventoryResponseDataAgingTotalsToJSON(value?: GetAnalyticInventoryResponseDataAgingTotals | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'items': value.items,
    'units': value.units,
    'costCents': value.costCents,
    'costKnownItems': value.costKnownItems,
    'listedValueCents': value.listedValueCents,
    'marketValueCents': value.marketValueCents,
  };
}

