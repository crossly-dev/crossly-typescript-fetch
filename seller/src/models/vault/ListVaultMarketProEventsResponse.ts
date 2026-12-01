import { exists, mapValues } from '../../runtime.ts';
import {
  ListVaultMarketProEventsItem,
  ListVaultMarketProEventsItemFromJSON,
  ListVaultMarketProEventsItemFromJSONTyped,
  ListVaultMarketProEventsItemToJSON,
} from './ListVaultMarketProEventsItem.ts';
import {
  Pagination,
  PaginationFromJSON,
  PaginationFromJSONTyped,
  PaginationToJSON,
} from '../common/Pagination.ts';

/**
 * The canonical collection envelope. The array is ALWAYS under `data`, never under the noun — so one accessor works for every list endpoint.
 */
export interface ListVaultMarketProEventsResponse {
  /**
   * The rows.
   */
  data: Array<ListVaultMarketProEventsItem>;
  pagination?: Pagination;
  /**
   * Endpoint-specific extras that are NOT pagination — e.g. `pendingCents`, `basis`. Omitted when empty.
   */
  meta?: { [key: string]: object; };
}

export function ListVaultMarketProEventsResponseFromJSON(json: any): ListVaultMarketProEventsResponse {
  return ListVaultMarketProEventsResponseFromJSONTyped(json, false);
}

export function ListVaultMarketProEventsResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListVaultMarketProEventsResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'data': ((json['data'] as Array<any>).map(ListVaultMarketProEventsItemFromJSON)),
    'pagination': !exists(json, 'pagination') ? undefined : PaginationFromJSON(json['pagination']),
    'meta': !exists(json, 'meta') ? undefined : json['meta'],
  };
}

export function ListVaultMarketProEventsResponseToJSON(value?: ListVaultMarketProEventsResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'data': ((value.data as Array<any>).map(ListVaultMarketProEventsItemToJSON)),
    'pagination': PaginationToJSON(value.pagination),
    'meta': value.meta,
  };
}

