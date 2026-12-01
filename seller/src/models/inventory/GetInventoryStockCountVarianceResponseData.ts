import { exists, mapValues } from '../../runtime.ts';
import {
  GetInventoryStockCountVarianceResponseDataRows,
  GetInventoryStockCountVarianceResponseDataRowsFromJSON,
  GetInventoryStockCountVarianceResponseDataRowsFromJSONTyped,
  GetInventoryStockCountVarianceResponseDataRowsToJSON,
} from './GetInventoryStockCountVarianceResponseDataRows.ts';
import {
  GetInventoryStockCountVarianceResponseDataTotals,
  GetInventoryStockCountVarianceResponseDataTotalsFromJSON,
  GetInventoryStockCountVarianceResponseDataTotalsFromJSONTyped,
  GetInventoryStockCountVarianceResponseDataTotalsToJSON,
} from './GetInventoryStockCountVarianceResponseDataTotals.ts';
import {
  ListInventoryStockCountsItem,
  ListInventoryStockCountsItemFromJSON,
  ListInventoryStockCountsItemFromJSONTyped,
  ListInventoryStockCountsItemToJSON,
} from './ListInventoryStockCountsItem.ts';

export interface GetInventoryStockCountVarianceResponseData {
  count: ListInventoryStockCountsItem;
  /**
   * Item lines that differ from the books (or were never counted), worst first; matches last.
   */
  rows: Array<GetInventoryStockCountVarianceResponseDataRows>;
  /**
   * Identified units expected in the scope and not scanned.
   */
  missingUnits: Array<GetInventoryStockCountVarianceResponseDataRows>;
  totals: GetInventoryStockCountVarianceResponseDataTotals;
}

export function GetInventoryStockCountVarianceResponseDataFromJSON(json: any): GetInventoryStockCountVarianceResponseData {
  return GetInventoryStockCountVarianceResponseDataFromJSONTyped(json, false);
}

export function GetInventoryStockCountVarianceResponseDataFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetInventoryStockCountVarianceResponseData {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'count': ListInventoryStockCountsItemFromJSON(json['count']),
    'rows': ((json['rows'] as Array<any>).map(GetInventoryStockCountVarianceResponseDataRowsFromJSON)),
    'missingUnits': ((json['missingUnits'] as Array<any>).map(GetInventoryStockCountVarianceResponseDataRowsFromJSON)),
    'totals': GetInventoryStockCountVarianceResponseDataTotalsFromJSON(json['totals']),
  };
}

export function GetInventoryStockCountVarianceResponseDataToJSON(value?: GetInventoryStockCountVarianceResponseData | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'count': ListInventoryStockCountsItemToJSON(value.count),
    'rows': ((value.rows as Array<any>).map(GetInventoryStockCountVarianceResponseDataRowsToJSON)),
    'missingUnits': ((value.missingUnits as Array<any>).map(GetInventoryStockCountVarianceResponseDataRowsToJSON)),
    'totals': GetInventoryStockCountVarianceResponseDataTotalsToJSON(value.totals),
  };
}

