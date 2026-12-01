import { exists, mapValues } from '../../runtime.ts';
import {
  ListVaultMarketHoldingsItem,
  ListVaultMarketHoldingsItemFromJSON,
  ListVaultMarketHoldingsItemFromJSONTyped,
  ListVaultMarketHoldingsItemToJSON,
} from './ListVaultMarketHoldingsItem.ts';
import {
  Pagination,
  PaginationFromJSON,
  PaginationFromJSONTyped,
  PaginationToJSON,
} from '../common/Pagination.ts';

/**
 * The canonical collection envelope. The array is ALWAYS under `data`, never under the noun — so one accessor works for every list endpoint.
 */
export interface ListVaultMarketHoldingsResponse {
  /**
   * The rows.
   */
  data: Array<ListVaultMarketHoldingsItem>;
  pagination?: Pagination;
  /**
   * Endpoint-specific extras that are NOT pagination — e.g. `pendingCents`, `basis`. Omitted when empty.
   */
  meta?: { [key: string]: object; };
}

export function ListVaultMarketHoldingsResponseFromJSON(json: any): ListVaultMarketHoldingsResponse {
  return ListVaultMarketHoldingsResponseFromJSONTyped(json, false);
}

export function ListVaultMarketHoldingsResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListVaultMarketHoldingsResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'data': ((json['data'] as Array<any>).map(ListVaultMarketHoldingsItemFromJSON)),
    'pagination': !exists(json, 'pagination') ? undefined : PaginationFromJSON(json['pagination']),
    'meta': !exists(json, 'meta') ? undefined : json['meta'],
  };
}

export function ListVaultMarketHoldingsResponseToJSON(value?: ListVaultMarketHoldingsResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'data': ((value.data as Array<any>).map(ListVaultMarketHoldingsItemToJSON)),
    'pagination': PaginationToJSON(value.pagination),
    'meta': value.meta,
  };
}

