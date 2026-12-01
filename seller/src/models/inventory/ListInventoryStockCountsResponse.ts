import { exists, mapValues } from '../../runtime.ts';
import {
  ListInventoryStockCountsItem,
  ListInventoryStockCountsItemFromJSON,
  ListInventoryStockCountsItemFromJSONTyped,
  ListInventoryStockCountsItemToJSON,
} from './ListInventoryStockCountsItem.ts';
import {
  Pagination,
  PaginationFromJSON,
  PaginationFromJSONTyped,
  PaginationToJSON,
} from '../common/Pagination.ts';

/**
 * The canonical collection envelope. The array is ALWAYS under `data`, never under the noun — so one accessor works for every list endpoint.
 */
export interface ListInventoryStockCountsResponse {
  /**
   * The rows.
   */
  data: Array<ListInventoryStockCountsItem>;
  pagination?: Pagination;
  /**
   * Endpoint-specific extras that are NOT pagination — e.g. `pendingCents`, `basis`. Omitted when empty.
   */
  meta?: { [key: string]: object; };
}

export function ListInventoryStockCountsResponseFromJSON(json: any): ListInventoryStockCountsResponse {
  return ListInventoryStockCountsResponseFromJSONTyped(json, false);
}

export function ListInventoryStockCountsResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListInventoryStockCountsResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'data': ((json['data'] as Array<any>).map(ListInventoryStockCountsItemFromJSON)),
    'pagination': !exists(json, 'pagination') ? undefined : PaginationFromJSON(json['pagination']),
    'meta': !exists(json, 'meta') ? undefined : json['meta'],
  };
}

export function ListInventoryStockCountsResponseToJSON(value?: ListInventoryStockCountsResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'data': ((value.data as Array<any>).map(ListInventoryStockCountsItemToJSON)),
    'pagination': PaginationToJSON(value.pagination),
    'meta': value.meta,
  };
}

