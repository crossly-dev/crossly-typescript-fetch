import { exists, mapValues } from '../../runtime.ts';
import {
  ListBuyerWishlistItemsItem,
  ListBuyerWishlistItemsItemFromJSON,
  ListBuyerWishlistItemsItemFromJSONTyped,
  ListBuyerWishlistItemsItemToJSON,
} from './ListBuyerWishlistItemsItem.ts';
import {
  Pagination,
  PaginationFromJSON,
  PaginationFromJSONTyped,
  PaginationToJSON,
} from '../common/Pagination.ts';

/**
 * The canonical collection envelope. The array is ALWAYS under `data`, never under the noun — so one accessor works for every list endpoint.
 */
export interface ListBuyerWishlistItemsResponse {
  /**
   * The rows.
   */
  data: Array<ListBuyerWishlistItemsItem>;
  pagination?: Pagination;
  /**
   * Endpoint-specific extras that are NOT pagination — e.g. `pendingCents`, `basis`. Omitted when empty.
   */
  meta?: { [key: string]: object; };
}

export function ListBuyerWishlistItemsResponseFromJSON(json: any): ListBuyerWishlistItemsResponse {
  return ListBuyerWishlistItemsResponseFromJSONTyped(json, false);
}

export function ListBuyerWishlistItemsResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListBuyerWishlistItemsResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'data': ((json['data'] as Array<any>).map(ListBuyerWishlistItemsItemFromJSON)),
    'pagination': !exists(json, 'pagination') ? undefined : PaginationFromJSON(json['pagination']),
    'meta': !exists(json, 'meta') ? undefined : json['meta'],
  };
}

export function ListBuyerWishlistItemsResponseToJSON(value?: ListBuyerWishlistItemsResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'data': ((value.data as Array<any>).map(ListBuyerWishlistItemsItemToJSON)),
    'pagination': PaginationToJSON(value.pagination),
    'meta': value.meta,
  };
}

