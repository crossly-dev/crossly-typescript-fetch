import { exists, mapValues } from '../../runtime.ts';
import {
  ListOrderCancelRequestsItem,
  ListOrderCancelRequestsItemFromJSON,
  ListOrderCancelRequestsItemFromJSONTyped,
  ListOrderCancelRequestsItemToJSON,
} from './ListOrderCancelRequestsItem.ts';
import {
  Pagination,
  PaginationFromJSON,
  PaginationFromJSONTyped,
  PaginationToJSON,
} from '../common/Pagination.ts';

/**
 * The canonical collection envelope. The array is ALWAYS under `data`, never under the noun — so one accessor works for every list endpoint.
 */
export interface ListOrderCancelRequestsResponse {
  /**
   * The rows.
   */
  data: Array<ListOrderCancelRequestsItem>;
  pagination?: Pagination;
  /**
   * Endpoint-specific extras that are NOT pagination — e.g. `pendingCents`, `basis`. Omitted when empty.
   */
  meta?: { [key: string]: object; };
}

export function ListOrderCancelRequestsResponseFromJSON(json: any): ListOrderCancelRequestsResponse {
  return ListOrderCancelRequestsResponseFromJSONTyped(json, false);
}

export function ListOrderCancelRequestsResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListOrderCancelRequestsResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'data': ((json['data'] as Array<any>).map(ListOrderCancelRequestsItemFromJSON)),
    'pagination': !exists(json, 'pagination') ? undefined : PaginationFromJSON(json['pagination']),
    'meta': !exists(json, 'meta') ? undefined : json['meta'],
  };
}

export function ListOrderCancelRequestsResponseToJSON(value?: ListOrderCancelRequestsResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'data': ((value.data as Array<any>).map(ListOrderCancelRequestsItemToJSON)),
    'pagination': PaginationToJSON(value.pagination),
    'meta': value.meta,
  };
}

