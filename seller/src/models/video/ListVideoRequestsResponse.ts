import { exists, mapValues } from '../../runtime.ts';
import {
  ListVideoRequestsItem,
  ListVideoRequestsItemFromJSON,
  ListVideoRequestsItemFromJSONTyped,
  ListVideoRequestsItemToJSON,
} from './ListVideoRequestsItem.ts';
import {
  Pagination,
  PaginationFromJSON,
  PaginationFromJSONTyped,
  PaginationToJSON,
} from '../common/Pagination.ts';

/**
 * The canonical collection envelope. The array is ALWAYS under `data`, never under the noun — so one accessor works for every list endpoint.
 */
export interface ListVideoRequestsResponse {
  /**
   * The rows.
   */
  data: Array<ListVideoRequestsItem>;
  pagination?: Pagination;
  /**
   * Endpoint-specific extras that are NOT pagination — e.g. `pendingCents`, `basis`. Omitted when empty.
   */
  meta?: { [key: string]: object; };
}

export function ListVideoRequestsResponseFromJSON(json: any): ListVideoRequestsResponse {
  return ListVideoRequestsResponseFromJSONTyped(json, false);
}

export function ListVideoRequestsResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListVideoRequestsResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'data': ((json['data'] as Array<any>).map(ListVideoRequestsItemFromJSON)),
    'pagination': !exists(json, 'pagination') ? undefined : PaginationFromJSON(json['pagination']),
    'meta': !exists(json, 'meta') ? undefined : json['meta'],
  };
}

export function ListVideoRequestsResponseToJSON(value?: ListVideoRequestsResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'data': ((value.data as Array<any>).map(ListVideoRequestsItemToJSON)),
    'pagination': PaginationToJSON(value.pagination),
    'meta': value.meta,
  };
}

