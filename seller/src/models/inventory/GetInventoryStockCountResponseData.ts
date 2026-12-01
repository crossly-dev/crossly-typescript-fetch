import { exists, mapValues } from '../../runtime.ts';
import {
  GetInventoryStockCountResponseDataLines,
  GetInventoryStockCountResponseDataLinesFromJSON,
  GetInventoryStockCountResponseDataLinesFromJSONTyped,
  GetInventoryStockCountResponseDataLinesToJSON,
} from './GetInventoryStockCountResponseDataLines.ts';
import {
  ListInventoryStockCountsItem,
  ListInventoryStockCountsItemFromJSON,
  ListInventoryStockCountsItemFromJSONTyped,
  ListInventoryStockCountsItemToJSON,
} from './ListInventoryStockCountsItem.ts';

export interface GetInventoryStockCountResponseData {
  count: ListInventoryStockCountsItem;
  lines: Array<GetInventoryStockCountResponseDataLines>;
}

export function GetInventoryStockCountResponseDataFromJSON(json: any): GetInventoryStockCountResponseData {
  return GetInventoryStockCountResponseDataFromJSONTyped(json, false);
}

export function GetInventoryStockCountResponseDataFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetInventoryStockCountResponseData {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'count': ListInventoryStockCountsItemFromJSON(json['count']),
    'lines': ((json['lines'] as Array<any>).map(GetInventoryStockCountResponseDataLinesFromJSON)),
  };
}

export function GetInventoryStockCountResponseDataToJSON(value?: GetInventoryStockCountResponseData | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'count': ListInventoryStockCountsItemToJSON(value.count),
    'lines': ((value.lines as Array<any>).map(GetInventoryStockCountResponseDataLinesToJSON)),
  };
}

