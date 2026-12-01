import { exists, mapValues } from '../../runtime.ts';
import {
  ListVaultMarketProQuotesItem,
  ListVaultMarketProQuotesItemFromJSON,
  ListVaultMarketProQuotesItemFromJSONTyped,
  ListVaultMarketProQuotesItemToJSON,
} from './ListVaultMarketProQuotesItem.ts';
import {
  Pagination,
  PaginationFromJSON,
  PaginationFromJSONTyped,
  PaginationToJSON,
} from '../common/Pagination.ts';

/**
 * The canonical collection envelope. The array is ALWAYS under `data`, never under the noun — so one accessor works for every list endpoint.
 */
export interface ListVaultMarketProQuotesResponse {
  /**
   * The rows.
   */
  data: Array<ListVaultMarketProQuotesItem>;
  pagination?: Pagination;
  /**
   * Endpoint-specific extras that are NOT pagination — e.g. `pendingCents`, `basis`. Omitted when empty.
   */
  meta?: { [key: string]: object; };
}

export function ListVaultMarketProQuotesResponseFromJSON(json: any): ListVaultMarketProQuotesResponse {
  return ListVaultMarketProQuotesResponseFromJSONTyped(json, false);
}

export function ListVaultMarketProQuotesResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListVaultMarketProQuotesResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'data': ((json['data'] as Array<any>).map(ListVaultMarketProQuotesItemFromJSON)),
    'pagination': !exists(json, 'pagination') ? undefined : PaginationFromJSON(json['pagination']),
    'meta': !exists(json, 'meta') ? undefined : json['meta'],
  };
}

export function ListVaultMarketProQuotesResponseToJSON(value?: ListVaultMarketProQuotesResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'data': ((value.data as Array<any>).map(ListVaultMarketProQuotesItemToJSON)),
    'pagination': PaginationToJSON(value.pagination),
    'meta': value.meta,
  };
}

