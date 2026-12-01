import { exists, mapValues } from '../../runtime.ts';
import {
  ListVaultMarketBlocksItemLines,
  ListVaultMarketBlocksItemLinesFromJSON,
  ListVaultMarketBlocksItemLinesFromJSONTyped,
  ListVaultMarketBlocksItemLinesToJSON,
} from './ListVaultMarketBlocksItemLines.ts';
import {
  ListVaultMarketBlocksItemOrder,
  ListVaultMarketBlocksItemOrderFromJSON,
  ListVaultMarketBlocksItemOrderFromJSONTyped,
  ListVaultMarketBlocksItemOrderToJSON,
} from './ListVaultMarketBlocksItemOrder.ts';

export interface ListVaultMarketBlocksItem {
  orderId: string;
  entityId: string;
  status: string;
  note?: string | null;
  fixAllocId?: string | null;
  order?: ListVaultMarketBlocksItemOrder | null;
  lines: Array<ListVaultMarketBlocksItemLines>;
  createdAt: string;
  allocatedAt?: string | null;
  method: string;
}

export function ListVaultMarketBlocksItemFromJSON(json: any): ListVaultMarketBlocksItem {
  return ListVaultMarketBlocksItemFromJSONTyped(json, false);
}

export function ListVaultMarketBlocksItemFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListVaultMarketBlocksItem {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'orderId': json['orderId'],
    'entityId': json['entityId'],
    'status': json['status'],
    'note': !exists(json, 'note') ? undefined : json['note'],
    'fixAllocId': !exists(json, 'fixAllocId') ? undefined : json['fixAllocId'],
    'order': !exists(json, 'order') ? undefined : ListVaultMarketBlocksItemOrderFromJSON(json['order']),
    'lines': ((json['lines'] as Array<any>).map(ListVaultMarketBlocksItemLinesFromJSON)),
    'createdAt': json['createdAt'],
    'allocatedAt': !exists(json, 'allocatedAt') ? undefined : json['allocatedAt'],
    'method': json['method'],
  };
}

export function ListVaultMarketBlocksItemToJSON(value?: ListVaultMarketBlocksItem | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'orderId': value.orderId,
    'entityId': value.entityId,
    'status': value.status,
    'note': value.note,
    'fixAllocId': value.fixAllocId,
    'order': ListVaultMarketBlocksItemOrderToJSON(value.order),
    'lines': ((value.lines as Array<any>).map(ListVaultMarketBlocksItemLinesToJSON)),
    'createdAt': value.createdAt,
    'allocatedAt': value.allocatedAt,
    'method': value.method,
  };
}

