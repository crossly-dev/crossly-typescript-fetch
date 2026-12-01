import { exists, mapValues } from '../../runtime.ts';
import {
  ListMarketProductsItem,
  ListMarketProductsItemFromJSON,
  ListMarketProductsItemFromJSONTyped,
  ListMarketProductsItemToJSON,
} from './ListMarketProductsItem.ts';
import {
  Pagination,
  PaginationFromJSON,
  PaginationFromJSONTyped,
  PaginationToJSON,
} from '../common/Pagination.ts';

/**
 * The canonical collection envelope. The array is ALWAYS under `data`, never under the noun — so one accessor works for every list endpoint.
 */
export interface ListMarketProductsResponse {
  /**
   * The rows.
   */
  data: Array<ListMarketProductsItem>;
  pagination?: Pagination;
  /**
   * Endpoint-specific extras that are NOT pagination — e.g. `pendingCents`, `basis`. Omitted when empty.
   */
  meta?: { [key: string]: object; };
}

export function ListMarketProductsResponseFromJSON(json: any): ListMarketProductsResponse {
  return ListMarketProductsResponseFromJSONTyped(json, false);
}

export function ListMarketProductsResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListMarketProductsResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'data': ((json['data'] as Array<any>).map(ListMarketProductsItemFromJSON)),
    'pagination': !exists(json, 'pagination') ? undefined : PaginationFromJSON(json['pagination']),
    'meta': !exists(json, 'meta') ? undefined : json['meta'],
  };
}

export function ListMarketProductsResponseToJSON(value?: ListMarketProductsResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'data': ((value.data as Array<any>).map(ListMarketProductsItemToJSON)),
    'pagination': PaginationToJSON(value.pagination),
    'meta': value.meta,
  };
}

