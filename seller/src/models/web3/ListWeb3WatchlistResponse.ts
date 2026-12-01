import { exists, mapValues } from '../../runtime.ts';
import {
  ListWeb3WatchlistItem,
  ListWeb3WatchlistItemFromJSON,
  ListWeb3WatchlistItemFromJSONTyped,
  ListWeb3WatchlistItemToJSON,
} from './ListWeb3WatchlistItem.ts';
import {
  Pagination,
  PaginationFromJSON,
  PaginationFromJSONTyped,
  PaginationToJSON,
} from '../common/Pagination.ts';

/**
 * The canonical collection envelope. The array is ALWAYS under `data`, never under the noun — so one accessor works for every list endpoint.
 */
export interface ListWeb3WatchlistResponse {
  /**
   * The rows.
   */
  data: Array<ListWeb3WatchlistItem>;
  pagination?: Pagination;
  /**
   * Endpoint-specific extras that are NOT pagination — e.g. `pendingCents`, `basis`. Omitted when empty.
   */
  meta?: { [key: string]: object; };
}

export function ListWeb3WatchlistResponseFromJSON(json: any): ListWeb3WatchlistResponse {
  return ListWeb3WatchlistResponseFromJSONTyped(json, false);
}

export function ListWeb3WatchlistResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListWeb3WatchlistResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'data': ((json['data'] as Array<any>).map(ListWeb3WatchlistItemFromJSON)),
    'pagination': !exists(json, 'pagination') ? undefined : PaginationFromJSON(json['pagination']),
    'meta': !exists(json, 'meta') ? undefined : json['meta'],
  };
}

export function ListWeb3WatchlistResponseToJSON(value?: ListWeb3WatchlistResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'data': ((value.data as Array<any>).map(ListWeb3WatchlistItemToJSON)),
    'pagination': PaginationToJSON(value.pagination),
    'meta': value.meta,
  };
}

