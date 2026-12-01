import { exists, mapValues } from '../../runtime.ts';
import {
  ListBuyerCatalogListingSoldHistoryItem,
  ListBuyerCatalogListingSoldHistoryItemFromJSON,
  ListBuyerCatalogListingSoldHistoryItemFromJSONTyped,
  ListBuyerCatalogListingSoldHistoryItemToJSON,
} from './ListBuyerCatalogListingSoldHistoryItem.ts';
import {
  Pagination,
  PaginationFromJSON,
  PaginationFromJSONTyped,
  PaginationToJSON,
} from '../common/Pagination.ts';

/**
 * The canonical collection envelope. The array is ALWAYS under `data`, never under the noun — so one accessor works for every list endpoint.
 */
export interface ListBuyerCatalogListingSoldHistoryResponse {
  /**
   * The rows.
   */
  data: Array<ListBuyerCatalogListingSoldHistoryItem>;
  pagination?: Pagination;
  /**
   * Endpoint-specific extras that are NOT pagination — e.g. `pendingCents`, `basis`. Omitted when empty.
   */
  meta?: { [key: string]: object; };
}

export function ListBuyerCatalogListingSoldHistoryResponseFromJSON(json: any): ListBuyerCatalogListingSoldHistoryResponse {
  return ListBuyerCatalogListingSoldHistoryResponseFromJSONTyped(json, false);
}

export function ListBuyerCatalogListingSoldHistoryResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListBuyerCatalogListingSoldHistoryResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'data': ((json['data'] as Array<any>).map(ListBuyerCatalogListingSoldHistoryItemFromJSON)),
    'pagination': !exists(json, 'pagination') ? undefined : PaginationFromJSON(json['pagination']),
    'meta': !exists(json, 'meta') ? undefined : json['meta'],
  };
}

export function ListBuyerCatalogListingSoldHistoryResponseToJSON(value?: ListBuyerCatalogListingSoldHistoryResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'data': ((value.data as Array<any>).map(ListBuyerCatalogListingSoldHistoryItemToJSON)),
    'pagination': PaginationToJSON(value.pagination),
    'meta': value.meta,
  };
}

