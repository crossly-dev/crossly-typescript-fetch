import { exists, mapValues } from '../../runtime.ts';
import {
  ListWorldShopListingsItem,
  ListWorldShopListingsItemFromJSON,
  ListWorldShopListingsItemFromJSONTyped,
  ListWorldShopListingsItemToJSON,
} from './ListWorldShopListingsItem.ts';
import {
  Pagination,
  PaginationFromJSON,
  PaginationFromJSONTyped,
  PaginationToJSON,
} from '../common/Pagination.ts';

/**
 * The canonical collection envelope. The array is ALWAYS under `data`, never under the noun — so one accessor works for every list endpoint.
 */
export interface ListWorldShopListingsResponse {
  /**
   * The rows.
   */
  data: Array<ListWorldShopListingsItem>;
  pagination?: Pagination;
  /**
   * Endpoint-specific extras that are NOT pagination — e.g. `pendingCents`, `basis`. Omitted when empty.
   */
  meta?: { [key: string]: object; };
}

export function ListWorldShopListingsResponseFromJSON(json: any): ListWorldShopListingsResponse {
  return ListWorldShopListingsResponseFromJSONTyped(json, false);
}

export function ListWorldShopListingsResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListWorldShopListingsResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'data': ((json['data'] as Array<any>).map(ListWorldShopListingsItemFromJSON)),
    'pagination': !exists(json, 'pagination') ? undefined : PaginationFromJSON(json['pagination']),
    'meta': !exists(json, 'meta') ? undefined : json['meta'],
  };
}

export function ListWorldShopListingsResponseToJSON(value?: ListWorldShopListingsResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'data': ((value.data as Array<any>).map(ListWorldShopListingsItemToJSON)),
    'pagination': PaginationToJSON(value.pagination),
    'meta': value.meta,
  };
}

