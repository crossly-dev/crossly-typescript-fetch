import { exists, mapValues } from '../../runtime.ts';
import {
  ListWeb3StoreWalletMarketplacesItem,
  ListWeb3StoreWalletMarketplacesItemFromJSON,
  ListWeb3StoreWalletMarketplacesItemFromJSONTyped,
  ListWeb3StoreWalletMarketplacesItemToJSON,
} from './ListWeb3StoreWalletMarketplacesItem.ts';
import {
  Pagination,
  PaginationFromJSON,
  PaginationFromJSONTyped,
  PaginationToJSON,
} from '../common/Pagination.ts';

/**
 * The canonical collection envelope. The array is ALWAYS under `data`, never under the noun — so one accessor works for every list endpoint.
 */
export interface ListWeb3StoreWalletMarketplacesResponse {
  /**
   * The rows.
   */
  data: Array<ListWeb3StoreWalletMarketplacesItem>;
  pagination?: Pagination;
  /**
   * Endpoint-specific extras that are NOT pagination — e.g. `pendingCents`, `basis`. Omitted when empty.
   */
  meta?: { [key: string]: object; };
}

export function ListWeb3StoreWalletMarketplacesResponseFromJSON(json: any): ListWeb3StoreWalletMarketplacesResponse {
  return ListWeb3StoreWalletMarketplacesResponseFromJSONTyped(json, false);
}

export function ListWeb3StoreWalletMarketplacesResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListWeb3StoreWalletMarketplacesResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'data': ((json['data'] as Array<any>).map(ListWeb3StoreWalletMarketplacesItemFromJSON)),
    'pagination': !exists(json, 'pagination') ? undefined : PaginationFromJSON(json['pagination']),
    'meta': !exists(json, 'meta') ? undefined : json['meta'],
  };
}

export function ListWeb3StoreWalletMarketplacesResponseToJSON(value?: ListWeb3StoreWalletMarketplacesResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'data': ((value.data as Array<any>).map(ListWeb3StoreWalletMarketplacesItemToJSON)),
    'pagination': PaginationToJSON(value.pagination),
    'meta': value.meta,
  };
}

