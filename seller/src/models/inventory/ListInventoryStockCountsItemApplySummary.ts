import { exists, mapValues } from '../../runtime.ts';
export interface ListInventoryStockCountsItemApplySummary {
  itemsAdjusted: number;
  unitsAdded: number;
  unitsRemoved: number;
  unitsMarkedLost: number;
  onlyCounted: boolean;
}

export function ListInventoryStockCountsItemApplySummaryFromJSON(json: any): ListInventoryStockCountsItemApplySummary {
  return ListInventoryStockCountsItemApplySummaryFromJSONTyped(json, false);
}

export function ListInventoryStockCountsItemApplySummaryFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListInventoryStockCountsItemApplySummary {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'itemsAdjusted': json['itemsAdjusted'],
    'unitsAdded': json['unitsAdded'],
    'unitsRemoved': json['unitsRemoved'],
    'unitsMarkedLost': json['unitsMarkedLost'],
    'onlyCounted': json['onlyCounted'],
  };
}

export function ListInventoryStockCountsItemApplySummaryToJSON(value?: ListInventoryStockCountsItemApplySummary | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'itemsAdjusted': value.itemsAdjusted,
    'unitsAdded': value.unitsAdded,
    'unitsRemoved': value.unitsRemoved,
    'unitsMarkedLost': value.unitsMarkedLost,
    'onlyCounted': value.onlyCounted,
  };
}

