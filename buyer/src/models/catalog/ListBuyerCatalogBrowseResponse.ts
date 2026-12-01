import { exists, mapValues } from '../../runtime.ts';
import {
  ListBuyerCatalogBrowseItem,
  ListBuyerCatalogBrowseItemFromJSON,
  ListBuyerCatalogBrowseItemFromJSONTyped,
  ListBuyerCatalogBrowseItemToJSON,
} from './ListBuyerCatalogBrowseItem.ts';
import {
  Pagination,
  PaginationFromJSON,
  PaginationFromJSONTyped,
  PaginationToJSON,
} from '../common/Pagination.ts';

/**
 * The canonical collection envelope. The array is ALWAYS under `data`, never under the noun — so one accessor works for every list endpoint.
 */
export interface ListBuyerCatalogBrowseResponse {
  /**
   * The rows.
   */
  data: Array<ListBuyerCatalogBrowseItem>;
  pagination?: Pagination;
  /**
   * Endpoint-specific extras that are NOT pagination — e.g. `pendingCents`, `basis`. Omitted when empty.
   */
  meta?: { [key: string]: object; };
}

export function ListBuyerCatalogBrowseResponseFromJSON(json: any): ListBuyerCatalogBrowseResponse {
  return ListBuyerCatalogBrowseResponseFromJSONTyped(json, false);
}

export function ListBuyerCatalogBrowseResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListBuyerCatalogBrowseResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'data': ((json['data'] as Array<any>).map(ListBuyerCatalogBrowseItemFromJSON)),
    'pagination': !exists(json, 'pagination') ? undefined : PaginationFromJSON(json['pagination']),
    'meta': !exists(json, 'meta') ? undefined : json['meta'],
  };
}

export function ListBuyerCatalogBrowseResponseToJSON(value?: ListBuyerCatalogBrowseResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'data': ((value.data as Array<any>).map(ListBuyerCatalogBrowseItemToJSON)),
    'pagination': PaginationToJSON(value.pagination),
    'meta': value.meta,
  };
}

