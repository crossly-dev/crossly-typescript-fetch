import { exists, mapValues } from '../../runtime.ts';
import {
  ListVaultMarketOptionMmQuotesItem,
  ListVaultMarketOptionMmQuotesItemFromJSON,
  ListVaultMarketOptionMmQuotesItemFromJSONTyped,
  ListVaultMarketOptionMmQuotesItemToJSON,
} from './ListVaultMarketOptionMmQuotesItem.ts';
import {
  Pagination,
  PaginationFromJSON,
  PaginationFromJSONTyped,
  PaginationToJSON,
} from '../common/Pagination.ts';

/**
 * The canonical collection envelope. The array is ALWAYS under `data`, never under the noun — so one accessor works for every list endpoint.
 */
export interface ListVaultMarketOptionMmQuotesResponse {
  /**
   * The rows.
   */
  data: Array<ListVaultMarketOptionMmQuotesItem>;
  pagination?: Pagination;
  /**
   * Endpoint-specific extras that are NOT pagination — e.g. `pendingCents`, `basis`. Omitted when empty.
   */
  meta?: { [key: string]: object; };
}

export function ListVaultMarketOptionMmQuotesResponseFromJSON(json: any): ListVaultMarketOptionMmQuotesResponse {
  return ListVaultMarketOptionMmQuotesResponseFromJSONTyped(json, false);
}

export function ListVaultMarketOptionMmQuotesResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListVaultMarketOptionMmQuotesResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'data': ((json['data'] as Array<any>).map(ListVaultMarketOptionMmQuotesItemFromJSON)),
    'pagination': !exists(json, 'pagination') ? undefined : PaginationFromJSON(json['pagination']),
    'meta': !exists(json, 'meta') ? undefined : json['meta'],
  };
}

export function ListVaultMarketOptionMmQuotesResponseToJSON(value?: ListVaultMarketOptionMmQuotesResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'data': ((value.data as Array<any>).map(ListVaultMarketOptionMmQuotesItemToJSON)),
    'pagination': PaginationToJSON(value.pagination),
    'meta': value.meta,
  };
}

