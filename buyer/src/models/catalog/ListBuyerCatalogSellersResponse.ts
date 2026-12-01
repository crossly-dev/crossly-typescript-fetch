import { exists, mapValues } from '../../runtime.ts';
import {
  ListBuyerCatalogSellersItem,
  ListBuyerCatalogSellersItemFromJSON,
  ListBuyerCatalogSellersItemFromJSONTyped,
  ListBuyerCatalogSellersItemToJSON,
} from './ListBuyerCatalogSellersItem.ts';
import {
  Pagination,
  PaginationFromJSON,
  PaginationFromJSONTyped,
  PaginationToJSON,
} from '../common/Pagination.ts';

/**
 * The canonical collection envelope. The array is ALWAYS under `data`, never under the noun — so one accessor works for every list endpoint.
 */
export interface ListBuyerCatalogSellersResponse {
  /**
   * The rows.
   */
  data: Array<ListBuyerCatalogSellersItem>;
  pagination?: Pagination;
  /**
   * Endpoint-specific extras that are NOT pagination — e.g. `pendingCents`, `basis`. Omitted when empty.
   */
  meta?: { [key: string]: object; };
}

export function ListBuyerCatalogSellersResponseFromJSON(json: any): ListBuyerCatalogSellersResponse {
  return ListBuyerCatalogSellersResponseFromJSONTyped(json, false);
}

export function ListBuyerCatalogSellersResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListBuyerCatalogSellersResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'data': ((json['data'] as Array<any>).map(ListBuyerCatalogSellersItemFromJSON)),
    'pagination': !exists(json, 'pagination') ? undefined : PaginationFromJSON(json['pagination']),
    'meta': !exists(json, 'meta') ? undefined : json['meta'],
  };
}

export function ListBuyerCatalogSellersResponseToJSON(value?: ListBuyerCatalogSellersResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'data': ((value.data as Array<any>).map(ListBuyerCatalogSellersItemToJSON)),
    'pagination': PaginationToJSON(value.pagination),
    'meta': value.meta,
  };
}

