import { exists, mapValues } from '../../runtime.ts';
import {
  ListVaultMarketLargeTraderReportsItem,
  ListVaultMarketLargeTraderReportsItemFromJSON,
  ListVaultMarketLargeTraderReportsItemFromJSONTyped,
  ListVaultMarketLargeTraderReportsItemToJSON,
} from './ListVaultMarketLargeTraderReportsItem.ts';
import {
  Pagination,
  PaginationFromJSON,
  PaginationFromJSONTyped,
  PaginationToJSON,
} from '../common/Pagination.ts';

/**
 * The canonical collection envelope. The array is ALWAYS under `data`, never under the noun — so one accessor works for every list endpoint.
 */
export interface ListVaultMarketLargeTraderReportsResponse {
  /**
   * The rows.
   */
  data: Array<ListVaultMarketLargeTraderReportsItem>;
  pagination?: Pagination;
  /**
   * Endpoint-specific extras that are NOT pagination — e.g. `pendingCents`, `basis`. Omitted when empty.
   */
  meta?: { [key: string]: object; };
}

export function ListVaultMarketLargeTraderReportsResponseFromJSON(json: any): ListVaultMarketLargeTraderReportsResponse {
  return ListVaultMarketLargeTraderReportsResponseFromJSONTyped(json, false);
}

export function ListVaultMarketLargeTraderReportsResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListVaultMarketLargeTraderReportsResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'data': ((json['data'] as Array<any>).map(ListVaultMarketLargeTraderReportsItemFromJSON)),
    'pagination': !exists(json, 'pagination') ? undefined : PaginationFromJSON(json['pagination']),
    'meta': !exists(json, 'meta') ? undefined : json['meta'],
  };
}

export function ListVaultMarketLargeTraderReportsResponseToJSON(value?: ListVaultMarketLargeTraderReportsResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'data': ((value.data as Array<any>).map(ListVaultMarketLargeTraderReportsItemToJSON)),
    'pagination': PaginationToJSON(value.pagination),
    'meta': value.meta,
  };
}

