import { exists, mapValues } from '../../runtime.ts';
import {
  ListWholesaleCatalogItemsItem,
  ListWholesaleCatalogItemsItemFromJSON,
  ListWholesaleCatalogItemsItemFromJSONTyped,
  ListWholesaleCatalogItemsItemToJSON,
} from './ListWholesaleCatalogItemsItem.ts';
import {
  Pagination,
  PaginationFromJSON,
  PaginationFromJSONTyped,
  PaginationToJSON,
} from '../common/Pagination.ts';

/**
 * The canonical collection envelope. The array is ALWAYS under `data`, never under the noun — so one accessor works for every list endpoint.
 */
export interface ListWholesaleCatalogItemsResponse {
  /**
   * The rows.
   */
  data: Array<ListWholesaleCatalogItemsItem>;
  pagination?: Pagination;
  /**
   * Endpoint-specific extras that are NOT pagination — e.g. `pendingCents`, `basis`. Omitted when empty.
   */
  meta?: { [key: string]: object; };
}

export function ListWholesaleCatalogItemsResponseFromJSON(json: any): ListWholesaleCatalogItemsResponse {
  return ListWholesaleCatalogItemsResponseFromJSONTyped(json, false);
}

export function ListWholesaleCatalogItemsResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListWholesaleCatalogItemsResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'data': ((json['data'] as Array<any>).map(ListWholesaleCatalogItemsItemFromJSON)),
    'pagination': !exists(json, 'pagination') ? undefined : PaginationFromJSON(json['pagination']),
    'meta': !exists(json, 'meta') ? undefined : json['meta'],
  };
}

export function ListWholesaleCatalogItemsResponseToJSON(value?: ListWholesaleCatalogItemsResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'data': ((value.data as Array<any>).map(ListWholesaleCatalogItemsItemToJSON)),
    'pagination': PaginationToJSON(value.pagination),
    'meta': value.meta,
  };
}

