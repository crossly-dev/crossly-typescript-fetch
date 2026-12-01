import { exists, mapValues } from '../../runtime.ts';
import {
  ListVaultMarketOffersItem,
  ListVaultMarketOffersItemFromJSON,
  ListVaultMarketOffersItemFromJSONTyped,
  ListVaultMarketOffersItemToJSON,
} from './ListVaultMarketOffersItem.ts';
import {
  Pagination,
  PaginationFromJSON,
  PaginationFromJSONTyped,
  PaginationToJSON,
} from '../common/Pagination.ts';

/**
 * The canonical collection envelope. The array is ALWAYS under `data`, never under the noun — so one accessor works for every list endpoint.
 */
export interface ListVaultMarketOffersResponse {
  /**
   * The rows.
   */
  data: Array<ListVaultMarketOffersItem>;
  pagination?: Pagination;
  /**
   * Endpoint-specific extras that are NOT pagination — e.g. `pendingCents`, `basis`. Omitted when empty.
   */
  meta?: { [key: string]: object; };
}

export function ListVaultMarketOffersResponseFromJSON(json: any): ListVaultMarketOffersResponse {
  return ListVaultMarketOffersResponseFromJSONTyped(json, false);
}

export function ListVaultMarketOffersResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListVaultMarketOffersResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'data': ((json['data'] as Array<any>).map(ListVaultMarketOffersItemFromJSON)),
    'pagination': !exists(json, 'pagination') ? undefined : PaginationFromJSON(json['pagination']),
    'meta': !exists(json, 'meta') ? undefined : json['meta'],
  };
}

export function ListVaultMarketOffersResponseToJSON(value?: ListVaultMarketOffersResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'data': ((value.data as Array<any>).map(ListVaultMarketOffersItemToJSON)),
    'pagination': PaginationToJSON(value.pagination),
    'meta': value.meta,
  };
}

