import { exists, mapValues } from '../../runtime.ts';
import {
  ListBuyerWalletPerksItem,
  ListBuyerWalletPerksItemFromJSON,
  ListBuyerWalletPerksItemFromJSONTyped,
  ListBuyerWalletPerksItemToJSON,
} from './ListBuyerWalletPerksItem.ts';
import {
  Pagination,
  PaginationFromJSON,
  PaginationFromJSONTyped,
  PaginationToJSON,
} from './Pagination.ts';

/**
 * The canonical collection envelope. The array is ALWAYS under `data`, never under the noun — so one accessor works for every list endpoint.
 */
export interface ListBuyerWalletPerksResponse {
  /**
   * The rows.
   */
  data: Array<ListBuyerWalletPerksItem>;
  pagination?: Pagination;
  /**
   * Endpoint-specific extras that are NOT pagination — e.g. `pendingCents`, `basis`. Omitted when empty.
   */
  meta?: { [key: string]: object; };
}

export function ListBuyerWalletPerksResponseFromJSON(json: any): ListBuyerWalletPerksResponse {
  return ListBuyerWalletPerksResponseFromJSONTyped(json, false);
}

export function ListBuyerWalletPerksResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListBuyerWalletPerksResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'data': ((json['data'] as Array<any>).map(ListBuyerWalletPerksItemFromJSON)),
    'pagination': !exists(json, 'pagination') ? undefined : PaginationFromJSON(json['pagination']),
    'meta': !exists(json, 'meta') ? undefined : json['meta'],
  };
}

export function ListBuyerWalletPerksResponseToJSON(value?: ListBuyerWalletPerksResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'data': ((value.data as Array<any>).map(ListBuyerWalletPerksItemToJSON)),
    'pagination': PaginationToJSON(value.pagination),
    'meta': value.meta,
  };
}

