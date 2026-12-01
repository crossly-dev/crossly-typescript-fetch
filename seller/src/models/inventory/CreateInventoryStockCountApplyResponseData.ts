import { exists, mapValues } from '../../runtime.ts';
import {
  CreateInventoryStockCountApplyResponseDataSummary,
  CreateInventoryStockCountApplyResponseDataSummaryFromJSON,
  CreateInventoryStockCountApplyResponseDataSummaryFromJSONTyped,
  CreateInventoryStockCountApplyResponseDataSummaryToJSON,
} from './CreateInventoryStockCountApplyResponseDataSummary.ts';
import {
  ListInventoryStockCountsItem,
  ListInventoryStockCountsItemFromJSON,
  ListInventoryStockCountsItemFromJSONTyped,
  ListInventoryStockCountsItemToJSON,
} from './ListInventoryStockCountsItem.ts';

export interface CreateInventoryStockCountApplyResponseData {
  count: ListInventoryStockCountsItem;
  summary: CreateInventoryStockCountApplyResponseDataSummary;
  /**
   * The bulk job the marketplace cascade reports to; null when nothing moved or sync was off.
   */
  bulkJobId?: string | null;
}

export function CreateInventoryStockCountApplyResponseDataFromJSON(json: any): CreateInventoryStockCountApplyResponseData {
  return CreateInventoryStockCountApplyResponseDataFromJSONTyped(json, false);
}

export function CreateInventoryStockCountApplyResponseDataFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateInventoryStockCountApplyResponseData {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'count': ListInventoryStockCountsItemFromJSON(json['count']),
    'summary': CreateInventoryStockCountApplyResponseDataSummaryFromJSON(json['summary']),
    'bulkJobId': !exists(json, 'bulkJobId') ? undefined : json['bulkJobId'],
  };
}

export function CreateInventoryStockCountApplyResponseDataToJSON(value?: CreateInventoryStockCountApplyResponseData | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'count': ListInventoryStockCountsItemToJSON(value.count),
    'summary': CreateInventoryStockCountApplyResponseDataSummaryToJSON(value.summary),
    'bulkJobId': value.bulkJobId,
  };
}

