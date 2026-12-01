import { exists, mapValues } from '../../runtime.ts';
import {
  ListBuyerCatalogListingVideosItem,
  ListBuyerCatalogListingVideosItemFromJSON,
  ListBuyerCatalogListingVideosItemFromJSONTyped,
  ListBuyerCatalogListingVideosItemToJSON,
} from './ListBuyerCatalogListingVideosItem.ts';
import {
  Pagination,
  PaginationFromJSON,
  PaginationFromJSONTyped,
  PaginationToJSON,
} from '../common/Pagination.ts';

/**
 * The canonical collection envelope. The array is ALWAYS under `data`, never under the noun — so one accessor works for every list endpoint.
 */
export interface ListBuyerCatalogListingVideosResponse {
  /**
   * The rows.
   */
  data: Array<ListBuyerCatalogListingVideosItem>;
  pagination?: Pagination;
  /**
   * Endpoint-specific extras that are NOT pagination — e.g. `pendingCents`, `basis`. Omitted when empty.
   */
  meta?: { [key: string]: object; };
}

export function ListBuyerCatalogListingVideosResponseFromJSON(json: any): ListBuyerCatalogListingVideosResponse {
  return ListBuyerCatalogListingVideosResponseFromJSONTyped(json, false);
}

export function ListBuyerCatalogListingVideosResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListBuyerCatalogListingVideosResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'data': ((json['data'] as Array<any>).map(ListBuyerCatalogListingVideosItemFromJSON)),
    'pagination': !exists(json, 'pagination') ? undefined : PaginationFromJSON(json['pagination']),
    'meta': !exists(json, 'meta') ? undefined : json['meta'],
  };
}

export function ListBuyerCatalogListingVideosResponseToJSON(value?: ListBuyerCatalogListingVideosResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'data': ((value.data as Array<any>).map(ListBuyerCatalogListingVideosItemToJSON)),
    'pagination': PaginationToJSON(value.pagination),
    'meta': value.meta,
  };
}

