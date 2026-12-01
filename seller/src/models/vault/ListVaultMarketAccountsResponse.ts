import { exists, mapValues } from '../../runtime.ts';
import {
  ListVaultMarketAccountsItem,
  ListVaultMarketAccountsItemFromJSON,
  ListVaultMarketAccountsItemFromJSONTyped,
  ListVaultMarketAccountsItemToJSON,
} from './ListVaultMarketAccountsItem.ts';
import {
  Pagination,
  PaginationFromJSON,
  PaginationFromJSONTyped,
  PaginationToJSON,
} from '../common/Pagination.ts';

/**
 * The canonical collection envelope. The array is ALWAYS under `data`, never under the noun — so one accessor works for every list endpoint.
 */
export interface ListVaultMarketAccountsResponse {
  /**
   * The rows.
   */
  data: Array<ListVaultMarketAccountsItem>;
  pagination?: Pagination;
  /**
   * Endpoint-specific extras that are NOT pagination — e.g. `pendingCents`, `basis`. Omitted when empty.
   */
  meta?: { [key: string]: object; };
}

export function ListVaultMarketAccountsResponseFromJSON(json: any): ListVaultMarketAccountsResponse {
  return ListVaultMarketAccountsResponseFromJSONTyped(json, false);
}

export function ListVaultMarketAccountsResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListVaultMarketAccountsResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'data': ((json['data'] as Array<any>).map(ListVaultMarketAccountsItemFromJSON)),
    'pagination': !exists(json, 'pagination') ? undefined : PaginationFromJSON(json['pagination']),
    'meta': !exists(json, 'meta') ? undefined : json['meta'],
  };
}

export function ListVaultMarketAccountsResponseToJSON(value?: ListVaultMarketAccountsResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'data': ((value.data as Array<any>).map(ListVaultMarketAccountsItemToJSON)),
    'pagination': PaginationToJSON(value.pagination),
    'meta': value.meta,
  };
}

