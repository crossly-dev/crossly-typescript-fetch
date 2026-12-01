import { exists, mapValues } from '../../runtime.ts';
import {
  ListBuyerVideoRequestsItem,
  ListBuyerVideoRequestsItemFromJSON,
  ListBuyerVideoRequestsItemFromJSONTyped,
  ListBuyerVideoRequestsItemToJSON,
} from './ListBuyerVideoRequestsItem.ts';
import {
  Pagination,
  PaginationFromJSON,
  PaginationFromJSONTyped,
  PaginationToJSON,
} from './Pagination.ts';

/**
 * The canonical collection envelope. The array is ALWAYS under `data`, never under the noun — so one accessor works for every list endpoint.
 */
export interface ListBuyerVideoRequestsResponse {
  /**
   * The rows.
   */
  data: Array<ListBuyerVideoRequestsItem>;
  pagination?: Pagination;
  /**
   * Endpoint-specific extras that are NOT pagination — e.g. `pendingCents`, `basis`. Omitted when empty.
   */
  meta?: { [key: string]: object; };
}

export function ListBuyerVideoRequestsResponseFromJSON(json: any): ListBuyerVideoRequestsResponse {
  return ListBuyerVideoRequestsResponseFromJSONTyped(json, false);
}

export function ListBuyerVideoRequestsResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListBuyerVideoRequestsResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'data': ((json['data'] as Array<any>).map(ListBuyerVideoRequestsItemFromJSON)),
    'pagination': !exists(json, 'pagination') ? undefined : PaginationFromJSON(json['pagination']),
    'meta': !exists(json, 'meta') ? undefined : json['meta'],
  };
}

export function ListBuyerVideoRequestsResponseToJSON(value?: ListBuyerVideoRequestsResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'data': ((value.data as Array<any>).map(ListBuyerVideoRequestsItemToJSON)),
    'pagination': PaginationToJSON(value.pagination),
    'meta': value.meta,
  };
}

