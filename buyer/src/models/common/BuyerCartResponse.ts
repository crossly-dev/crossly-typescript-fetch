import { exists, mapValues } from '../../runtime.ts';
import {
  ListBuyerCartSavedItem,
  ListBuyerCartSavedItemFromJSON,
  ListBuyerCartSavedItemFromJSONTyped,
  ListBuyerCartSavedItemToJSON,
} from '../cart/ListBuyerCartSavedItem.ts';
import {
  Pagination,
  PaginationFromJSON,
  PaginationFromJSONTyped,
  PaginationToJSON,
} from './Pagination.ts';

/**
 * The canonical collection envelope. The array is ALWAYS under `data`, never under the noun — so one accessor works for every list endpoint.
 */
export interface BuyerCartResponse {
  /**
   * The rows.
   */
  data: Array<ListBuyerCartSavedItem>;
  pagination?: Pagination;
  /**
   * Endpoint-specific extras that are NOT pagination — e.g. `pendingCents`, `basis`. Omitted when empty.
   */
  meta?: { [key: string]: object; };
}

export function BuyerCartResponseFromJSON(json: any): BuyerCartResponse {
  return BuyerCartResponseFromJSONTyped(json, false);
}

export function BuyerCartResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): BuyerCartResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'data': ((json['data'] as Array<any>).map(ListBuyerCartSavedItemFromJSON)),
    'pagination': !exists(json, 'pagination') ? undefined : PaginationFromJSON(json['pagination']),
    'meta': !exists(json, 'meta') ? undefined : json['meta'],
  };
}

export function BuyerCartResponseToJSON(value?: BuyerCartResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'data': ((value.data as Array<any>).map(ListBuyerCartSavedItemToJSON)),
    'pagination': PaginationToJSON(value.pagination),
    'meta': value.meta,
  };
}

