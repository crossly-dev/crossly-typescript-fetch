import { exists, mapValues } from '../../runtime.ts';
import {
  ListBuyerVaultMarketWatchlistItem,
  ListBuyerVaultMarketWatchlistItemFromJSON,
  ListBuyerVaultMarketWatchlistItemFromJSONTyped,
  ListBuyerVaultMarketWatchlistItemToJSON,
} from './ListBuyerVaultMarketWatchlistItem.ts';
import {
  Pagination,
  PaginationFromJSON,
  PaginationFromJSONTyped,
  PaginationToJSON,
} from '../common/Pagination.ts';

/**
 * The canonical collection envelope. The array is ALWAYS under `data`, never under the noun — so one accessor works for every list endpoint.
 */
export interface ListBuyerVaultMarketWatchlistResponse {
  /**
   * The rows.
   */
  data: Array<ListBuyerVaultMarketWatchlistItem>;
  pagination?: Pagination;
  /**
   * Endpoint-specific extras that are NOT pagination — e.g. `pendingCents`, `basis`. Omitted when empty.
   */
  meta?: { [key: string]: object; };
}

export function ListBuyerVaultMarketWatchlistResponseFromJSON(json: any): ListBuyerVaultMarketWatchlistResponse {
  return ListBuyerVaultMarketWatchlistResponseFromJSONTyped(json, false);
}

export function ListBuyerVaultMarketWatchlistResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListBuyerVaultMarketWatchlistResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'data': ((json['data'] as Array<any>).map(ListBuyerVaultMarketWatchlistItemFromJSON)),
    'pagination': !exists(json, 'pagination') ? undefined : PaginationFromJSON(json['pagination']),
    'meta': !exists(json, 'meta') ? undefined : json['meta'],
  };
}

export function ListBuyerVaultMarketWatchlistResponseToJSON(value?: ListBuyerVaultMarketWatchlistResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'data': ((value.data as Array<any>).map(ListBuyerVaultMarketWatchlistItemToJSON)),
    'pagination': PaginationToJSON(value.pagination),
    'meta': value.meta,
  };
}

