import { exists, mapValues } from '../../runtime.ts';
import {
  ListVaultMarketInstantExitHistoryItem,
  ListVaultMarketInstantExitHistoryItemFromJSON,
  ListVaultMarketInstantExitHistoryItemFromJSONTyped,
  ListVaultMarketInstantExitHistoryItemToJSON,
} from './ListVaultMarketInstantExitHistoryItem.ts';
import {
  Pagination,
  PaginationFromJSON,
  PaginationFromJSONTyped,
  PaginationToJSON,
} from '../common/Pagination.ts';

/**
 * The canonical collection envelope. The array is ALWAYS under `data`, never under the noun — so one accessor works for every list endpoint.
 */
export interface ListVaultMarketInstantExitHistoryResponse {
  /**
   * The rows.
   */
  data: Array<ListVaultMarketInstantExitHistoryItem>;
  pagination?: Pagination;
  /**
   * Endpoint-specific extras that are NOT pagination — e.g. `pendingCents`, `basis`. Omitted when empty.
   */
  meta?: { [key: string]: object; };
}

export function ListVaultMarketInstantExitHistoryResponseFromJSON(json: any): ListVaultMarketInstantExitHistoryResponse {
  return ListVaultMarketInstantExitHistoryResponseFromJSONTyped(json, false);
}

export function ListVaultMarketInstantExitHistoryResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListVaultMarketInstantExitHistoryResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'data': ((json['data'] as Array<any>).map(ListVaultMarketInstantExitHistoryItemFromJSON)),
    'pagination': !exists(json, 'pagination') ? undefined : PaginationFromJSON(json['pagination']),
    'meta': !exists(json, 'meta') ? undefined : json['meta'],
  };
}

export function ListVaultMarketInstantExitHistoryResponseToJSON(value?: ListVaultMarketInstantExitHistoryResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'data': ((value.data as Array<any>).map(ListVaultMarketInstantExitHistoryItemToJSON)),
    'pagination': PaginationToJSON(value.pagination),
    'meta': value.meta,
  };
}

