import { exists, mapValues } from '../../runtime.ts';
import {
  ListVaultMarketNavHistoryItem,
  ListVaultMarketNavHistoryItemFromJSON,
  ListVaultMarketNavHistoryItemFromJSONTyped,
  ListVaultMarketNavHistoryItemToJSON,
} from './ListVaultMarketNavHistoryItem.ts';
import {
  Pagination,
  PaginationFromJSON,
  PaginationFromJSONTyped,
  PaginationToJSON,
} from '../common/Pagination.ts';

/**
 * The canonical collection envelope. The array is ALWAYS under `data`, never under the noun — so one accessor works for every list endpoint.
 */
export interface ListVaultMarketNavHistoryResponse {
  /**
   * The rows.
   */
  data: Array<ListVaultMarketNavHistoryItem>;
  pagination?: Pagination;
  /**
   * Endpoint-specific extras that are NOT pagination — e.g. `pendingCents`, `basis`. Omitted when empty.
   */
  meta?: { [key: string]: object; };
}

export function ListVaultMarketNavHistoryResponseFromJSON(json: any): ListVaultMarketNavHistoryResponse {
  return ListVaultMarketNavHistoryResponseFromJSONTyped(json, false);
}

export function ListVaultMarketNavHistoryResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListVaultMarketNavHistoryResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'data': ((json['data'] as Array<any>).map(ListVaultMarketNavHistoryItemFromJSON)),
    'pagination': !exists(json, 'pagination') ? undefined : PaginationFromJSON(json['pagination']),
    'meta': !exists(json, 'meta') ? undefined : json['meta'],
  };
}

export function ListVaultMarketNavHistoryResponseToJSON(value?: ListVaultMarketNavHistoryResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'data': ((value.data as Array<any>).map(ListVaultMarketNavHistoryItemToJSON)),
    'pagination': PaginationToJSON(value.pagination),
    'meta': value.meta,
  };
}

