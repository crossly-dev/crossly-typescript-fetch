import { exists, mapValues } from '../../runtime.ts';
import {
  ListWeb3StoreWalletBalancesItem,
  ListWeb3StoreWalletBalancesItemFromJSON,
  ListWeb3StoreWalletBalancesItemFromJSONTyped,
  ListWeb3StoreWalletBalancesItemToJSON,
} from './ListWeb3StoreWalletBalancesItem.ts';
import {
  Pagination,
  PaginationFromJSON,
  PaginationFromJSONTyped,
  PaginationToJSON,
} from '../common/Pagination.ts';

/**
 * The canonical collection envelope. The array is ALWAYS under `data`, never under the noun — so one accessor works for every list endpoint.
 */
export interface ListWeb3StoreWalletBalancesResponse {
  /**
   * The rows.
   */
  data: Array<ListWeb3StoreWalletBalancesItem>;
  pagination?: Pagination;
  /**
   * Endpoint-specific extras that are NOT pagination — e.g. `pendingCents`, `basis`. Omitted when empty.
   */
  meta?: { [key: string]: object; };
}

export function ListWeb3StoreWalletBalancesResponseFromJSON(json: any): ListWeb3StoreWalletBalancesResponse {
  return ListWeb3StoreWalletBalancesResponseFromJSONTyped(json, false);
}

export function ListWeb3StoreWalletBalancesResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListWeb3StoreWalletBalancesResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'data': ((json['data'] as Array<any>).map(ListWeb3StoreWalletBalancesItemFromJSON)),
    'pagination': !exists(json, 'pagination') ? undefined : PaginationFromJSON(json['pagination']),
    'meta': !exists(json, 'meta') ? undefined : json['meta'],
  };
}

export function ListWeb3StoreWalletBalancesResponseToJSON(value?: ListWeb3StoreWalletBalancesResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'data': ((value.data as Array<any>).map(ListWeb3StoreWalletBalancesItemToJSON)),
    'pagination': PaginationToJSON(value.pagination),
    'meta': value.meta,
  };
}

