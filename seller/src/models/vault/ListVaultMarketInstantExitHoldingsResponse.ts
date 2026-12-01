import { exists, mapValues } from '../../runtime.ts';
import {
  ListVaultMarketInstantExitHoldingsItem,
  ListVaultMarketInstantExitHoldingsItemFromJSON,
  ListVaultMarketInstantExitHoldingsItemFromJSONTyped,
  ListVaultMarketInstantExitHoldingsItemToJSON,
} from './ListVaultMarketInstantExitHoldingsItem.ts';
import {
  Pagination,
  PaginationFromJSON,
  PaginationFromJSONTyped,
  PaginationToJSON,
} from '../common/Pagination.ts';

/**
 * The canonical collection envelope. The array is ALWAYS under `data`, never under the noun — so one accessor works for every list endpoint.
 */
export interface ListVaultMarketInstantExitHoldingsResponse {
  /**
   * The rows.
   */
  data: Array<ListVaultMarketInstantExitHoldingsItem>;
  pagination?: Pagination;
  /**
   * Endpoint-specific extras that are NOT pagination — e.g. `pendingCents`, `basis`. Omitted when empty.
   */
  meta?: { [key: string]: object; };
}

export function ListVaultMarketInstantExitHoldingsResponseFromJSON(json: any): ListVaultMarketInstantExitHoldingsResponse {
  return ListVaultMarketInstantExitHoldingsResponseFromJSONTyped(json, false);
}

export function ListVaultMarketInstantExitHoldingsResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListVaultMarketInstantExitHoldingsResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'data': ((json['data'] as Array<any>).map(ListVaultMarketInstantExitHoldingsItemFromJSON)),
    'pagination': !exists(json, 'pagination') ? undefined : PaginationFromJSON(json['pagination']),
    'meta': !exists(json, 'meta') ? undefined : json['meta'],
  };
}

export function ListVaultMarketInstantExitHoldingsResponseToJSON(value?: ListVaultMarketInstantExitHoldingsResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'data': ((value.data as Array<any>).map(ListVaultMarketInstantExitHoldingsItemToJSON)),
    'pagination': PaginationToJSON(value.pagination),
    'meta': value.meta,
  };
}

