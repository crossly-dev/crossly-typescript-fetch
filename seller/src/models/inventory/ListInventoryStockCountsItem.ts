import { exists, mapValues } from '../../runtime.ts';
import {
  ListInventoryStockCountsItemApplySummary,
  ListInventoryStockCountsItemApplySummaryFromJSON,
  ListInventoryStockCountsItemApplySummaryFromJSONTyped,
  ListInventoryStockCountsItemApplySummaryToJSON,
} from './ListInventoryStockCountsItemApplySummary.ts';

export interface ListInventoryStockCountsItem {
  id: string;
  storeId?: string | null;
  scope: ListInventoryStockCountsItemScopeEnum;
  /**
   * The location or label; null for `all`.
   */
  scopeValue?: string | null;
  name: string;
  status: ListInventoryStockCountsItemStatusEnum;
  note?: string | null;
  /**
   * Item lines (unit lines are not counted here).
   */
  itemLines: number;
  /**
   * Item lines counted at least once (scanned or typed).
   */
  countedLines: number;
  createdAt: string;
  updatedAt: string;
  appliedAt?: string | null;
  cancelledAt?: string | null;
  applySummary?: ListInventoryStockCountsItemApplySummary | null;
}

export enum ListInventoryStockCountsItemScopeEnum {
  All = 'all',
  Label = 'label',
  Location = 'location'
}/**
*/
export enum ListInventoryStockCountsItemStatusEnum {
  Cancelled = 'cancelled',
  Open = 'open',
  Applied = 'applied',
  Reviewing = 'reviewing'
}

export function ListInventoryStockCountsItemFromJSON(json: any): ListInventoryStockCountsItem {
  return ListInventoryStockCountsItemFromJSONTyped(json, false);
}

export function ListInventoryStockCountsItemFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListInventoryStockCountsItem {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'id': json['id'],
    'storeId': !exists(json, 'storeId') ? undefined : json['storeId'],
    'scope': json['scope'],
    'scopeValue': !exists(json, 'scopeValue') ? undefined : json['scopeValue'],
    'name': json['name'],
    'status': json['status'],
    'note': !exists(json, 'note') ? undefined : json['note'],
    'itemLines': json['itemLines'],
    'countedLines': json['countedLines'],
    'createdAt': json['createdAt'],
    'updatedAt': json['updatedAt'],
    'appliedAt': !exists(json, 'appliedAt') ? undefined : json['appliedAt'],
    'cancelledAt': !exists(json, 'cancelledAt') ? undefined : json['cancelledAt'],
    'applySummary': !exists(json, 'applySummary') ? undefined : ListInventoryStockCountsItemApplySummaryFromJSON(json['applySummary']),
  };
}

export function ListInventoryStockCountsItemToJSON(value?: ListInventoryStockCountsItem | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'id': value.id,
    'storeId': value.storeId,
    'scope': value.scope,
    'scopeValue': value.scopeValue,
    'name': value.name,
    'status': value.status,
    'note': value.note,
    'itemLines': value.itemLines,
    'countedLines': value.countedLines,
    'createdAt': value.createdAt,
    'updatedAt': value.updatedAt,
    'appliedAt': value.appliedAt,
    'cancelledAt': value.cancelledAt,
    'applySummary': ListInventoryStockCountsItemApplySummaryToJSON(value.applySummary),
  };
}

