import { exists, mapValues } from '../../runtime.ts';
import {
  ListBuyerSizeMemorySizesItem,
  ListBuyerSizeMemorySizesItemFromJSON,
  ListBuyerSizeMemorySizesItemFromJSONTyped,
  ListBuyerSizeMemorySizesItemToJSON,
} from './ListBuyerSizeMemorySizesItem.ts';
import {
  Pagination,
  PaginationFromJSON,
  PaginationFromJSONTyped,
  PaginationToJSON,
} from './Pagination.ts';

/**
 * The canonical collection envelope. The array is ALWAYS under `data`, never under the noun — so one accessor works for every list endpoint.
 */
export interface ListBuyerSizeMemorySizesResponse {
  /**
   * The rows.
   */
  data: Array<ListBuyerSizeMemorySizesItem>;
  pagination?: Pagination;
  /**
   * Endpoint-specific extras that are NOT pagination — e.g. `pendingCents`, `basis`. Omitted when empty.
   */
  meta?: { [key: string]: object; };
}

export function ListBuyerSizeMemorySizesResponseFromJSON(json: any): ListBuyerSizeMemorySizesResponse {
  return ListBuyerSizeMemorySizesResponseFromJSONTyped(json, false);
}

export function ListBuyerSizeMemorySizesResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListBuyerSizeMemorySizesResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'data': ((json['data'] as Array<any>).map(ListBuyerSizeMemorySizesItemFromJSON)),
    'pagination': !exists(json, 'pagination') ? undefined : PaginationFromJSON(json['pagination']),
    'meta': !exists(json, 'meta') ? undefined : json['meta'],
  };
}

export function ListBuyerSizeMemorySizesResponseToJSON(value?: ListBuyerSizeMemorySizesResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'data': ((value.data as Array<any>).map(ListBuyerSizeMemorySizesItemToJSON)),
    'pagination': PaginationToJSON(value.pagination),
    'meta': value.meta,
  };
}

