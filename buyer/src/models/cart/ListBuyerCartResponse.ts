import { exists, mapValues } from '../../runtime.ts';
import {
  ListBuyerCartItem,
  ListBuyerCartItemFromJSON,
  ListBuyerCartItemFromJSONTyped,
  ListBuyerCartItemToJSON,
} from './ListBuyerCartItem.ts';
import {
  Pagination,
  PaginationFromJSON,
  PaginationFromJSONTyped,
  PaginationToJSON,
} from '../common/Pagination.ts';

/**
 * The canonical collection envelope. The array is ALWAYS under `data`, never under the noun — so one accessor works for every list endpoint.
 */
export interface ListBuyerCartResponse {
  /**
   * The rows.
   */
  data: Array<ListBuyerCartItem>;
  pagination?: Pagination;
  /**
   * Endpoint-specific extras that are NOT pagination — e.g. `pendingCents`, `basis`. Omitted when empty.
   */
  meta?: { [key: string]: object; };
}

export function ListBuyerCartResponseFromJSON(json: any): ListBuyerCartResponse {
  return ListBuyerCartResponseFromJSONTyped(json, false);
}

export function ListBuyerCartResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListBuyerCartResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'data': ((json['data'] as Array<any>).map(ListBuyerCartItemFromJSON)),
    'pagination': !exists(json, 'pagination') ? undefined : PaginationFromJSON(json['pagination']),
    'meta': !exists(json, 'meta') ? undefined : json['meta'],
  };
}

export function ListBuyerCartResponseToJSON(value?: ListBuyerCartResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'data': ((value.data as Array<any>).map(ListBuyerCartItemToJSON)),
    'pagination': PaginationToJSON(value.pagination),
    'meta': value.meta,
  };
}

