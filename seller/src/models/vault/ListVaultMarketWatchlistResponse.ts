import { exists, mapValues } from '../../runtime.ts';
import {
  ListVaultMarketWatchlistItem,
  ListVaultMarketWatchlistItemFromJSON,
  ListVaultMarketWatchlistItemFromJSONTyped,
  ListVaultMarketWatchlistItemToJSON,
} from './ListVaultMarketWatchlistItem.ts';
import {
  Pagination,
  PaginationFromJSON,
  PaginationFromJSONTyped,
  PaginationToJSON,
} from '../common/Pagination.ts';

/**
 * The canonical collection envelope. The array is ALWAYS under `data`, never under the noun — so one accessor works for every list endpoint.
 */
export interface ListVaultMarketWatchlistResponse {
  /**
   * The rows.
   */
  data: Array<ListVaultMarketWatchlistItem>;
  pagination?: Pagination;
  /**
   * Endpoint-specific extras that are NOT pagination — e.g. `pendingCents`, `basis`. Omitted when empty.
   */
  meta?: { [key: string]: object; };
}

export function ListVaultMarketWatchlistResponseFromJSON(json: any): ListVaultMarketWatchlistResponse {
  return ListVaultMarketWatchlistResponseFromJSONTyped(json, false);
}

export function ListVaultMarketWatchlistResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListVaultMarketWatchlistResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'data': ((json['data'] as Array<any>).map(ListVaultMarketWatchlistItemFromJSON)),
    'pagination': !exists(json, 'pagination') ? undefined : PaginationFromJSON(json['pagination']),
    'meta': !exists(json, 'meta') ? undefined : json['meta'],
  };
}

export function ListVaultMarketWatchlistResponseToJSON(value?: ListVaultMarketWatchlistResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'data': ((value.data as Array<any>).map(ListVaultMarketWatchlistItemToJSON)),
    'pagination': PaginationToJSON(value.pagination),
    'meta': value.meta,
  };
}

