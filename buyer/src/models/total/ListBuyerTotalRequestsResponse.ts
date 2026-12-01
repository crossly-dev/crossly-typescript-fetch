import { exists, mapValues } from '../../runtime.ts';
import {
  ListBuyerTotalRequestsItem,
  ListBuyerTotalRequestsItemFromJSON,
  ListBuyerTotalRequestsItemFromJSONTyped,
  ListBuyerTotalRequestsItemToJSON,
} from './ListBuyerTotalRequestsItem.ts';
import {
  Pagination,
  PaginationFromJSON,
  PaginationFromJSONTyped,
  PaginationToJSON,
} from '../common/Pagination.ts';

/**
 * The canonical collection envelope. The array is ALWAYS under `data`, never under the noun — so one accessor works for every list endpoint.
 */
export interface ListBuyerTotalRequestsResponse {
  /**
   * The rows.
   */
  data: Array<ListBuyerTotalRequestsItem>;
  pagination?: Pagination;
  /**
   * Endpoint-specific extras that are NOT pagination — e.g. `pendingCents`, `basis`. Omitted when empty.
   */
  meta?: { [key: string]: object; };
}

export function ListBuyerTotalRequestsResponseFromJSON(json: any): ListBuyerTotalRequestsResponse {
  return ListBuyerTotalRequestsResponseFromJSONTyped(json, false);
}

export function ListBuyerTotalRequestsResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListBuyerTotalRequestsResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'data': ((json['data'] as Array<any>).map(ListBuyerTotalRequestsItemFromJSON)),
    'pagination': !exists(json, 'pagination') ? undefined : PaginationFromJSON(json['pagination']),
    'meta': !exists(json, 'meta') ? undefined : json['meta'],
  };
}

export function ListBuyerTotalRequestsResponseToJSON(value?: ListBuyerTotalRequestsResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'data': ((value.data as Array<any>).map(ListBuyerTotalRequestsItemToJSON)),
    'pagination': PaginationToJSON(value.pagination),
    'meta': value.meta,
  };
}

