import { exists, mapValues } from '../../runtime.ts';
import {
  ListVaultMarketDigestHistoryItem,
  ListVaultMarketDigestHistoryItemFromJSON,
  ListVaultMarketDigestHistoryItemFromJSONTyped,
  ListVaultMarketDigestHistoryItemToJSON,
} from './ListVaultMarketDigestHistoryItem.ts';
import {
  Pagination,
  PaginationFromJSON,
  PaginationFromJSONTyped,
  PaginationToJSON,
} from '../common/Pagination.ts';

/**
 * The canonical collection envelope. The array is ALWAYS under `data`, never under the noun — so one accessor works for every list endpoint.
 */
export interface ListVaultMarketDigestHistoryResponse {
  /**
   * The rows.
   */
  data: Array<ListVaultMarketDigestHistoryItem>;
  pagination?: Pagination;
  /**
   * Endpoint-specific extras that are NOT pagination — e.g. `pendingCents`, `basis`. Omitted when empty.
   */
  meta?: { [key: string]: object; };
}

export function ListVaultMarketDigestHistoryResponseFromJSON(json: any): ListVaultMarketDigestHistoryResponse {
  return ListVaultMarketDigestHistoryResponseFromJSONTyped(json, false);
}

export function ListVaultMarketDigestHistoryResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListVaultMarketDigestHistoryResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'data': ((json['data'] as Array<any>).map(ListVaultMarketDigestHistoryItemFromJSON)),
    'pagination': !exists(json, 'pagination') ? undefined : PaginationFromJSON(json['pagination']),
    'meta': !exists(json, 'meta') ? undefined : json['meta'],
  };
}

export function ListVaultMarketDigestHistoryResponseToJSON(value?: ListVaultMarketDigestHistoryResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'data': ((value.data as Array<any>).map(ListVaultMarketDigestHistoryItemToJSON)),
    'pagination': PaginationToJSON(value.pagination),
    'meta': value.meta,
  };
}

