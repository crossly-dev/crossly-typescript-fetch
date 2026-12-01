import { exists, mapValues } from '../../runtime.ts';
import {
  ListBuyerWishlistMembersItem,
  ListBuyerWishlistMembersItemFromJSON,
  ListBuyerWishlistMembersItemFromJSONTyped,
  ListBuyerWishlistMembersItemToJSON,
} from './ListBuyerWishlistMembersItem.ts';
import {
  Pagination,
  PaginationFromJSON,
  PaginationFromJSONTyped,
  PaginationToJSON,
} from '../common/Pagination.ts';

/**
 * The canonical collection envelope. The array is ALWAYS under `data`, never under the noun — so one accessor works for every list endpoint.
 */
export interface ListBuyerWishlistMembersResponse {
  /**
   * The rows.
   */
  data: Array<ListBuyerWishlistMembersItem>;
  pagination?: Pagination;
  /**
   * Endpoint-specific extras that are NOT pagination — e.g. `pendingCents`, `basis`. Omitted when empty.
   */
  meta?: { [key: string]: object; };
}

export function ListBuyerWishlistMembersResponseFromJSON(json: any): ListBuyerWishlistMembersResponse {
  return ListBuyerWishlistMembersResponseFromJSONTyped(json, false);
}

export function ListBuyerWishlistMembersResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListBuyerWishlistMembersResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'data': ((json['data'] as Array<any>).map(ListBuyerWishlistMembersItemFromJSON)),
    'pagination': !exists(json, 'pagination') ? undefined : PaginationFromJSON(json['pagination']),
    'meta': !exists(json, 'meta') ? undefined : json['meta'],
  };
}

export function ListBuyerWishlistMembersResponseToJSON(value?: ListBuyerWishlistMembersResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'data': ((value.data as Array<any>).map(ListBuyerWishlistMembersItemToJSON)),
    'pagination': PaginationToJSON(value.pagination),
    'meta': value.meta,
  };
}

