import { exists, mapValues } from '../../runtime.ts';
import {
  ListAuthSessionsItem,
  ListAuthSessionsItemFromJSON,
  ListAuthSessionsItemFromJSONTyped,
  ListAuthSessionsItemToJSON,
} from './ListAuthSessionsItem.ts';
import {
  Pagination,
  PaginationFromJSON,
  PaginationFromJSONTyped,
  PaginationToJSON,
} from './Pagination.ts';

/**
 * The canonical collection envelope. The array is ALWAYS under `data`, never under the noun — so one accessor works for every list endpoint.
 */
export interface ListAuthSessionsResponse {
  /**
   * The rows.
   */
  data: Array<ListAuthSessionsItem>;
  pagination?: Pagination;
  /**
   * Endpoint-specific extras that are NOT pagination — e.g. `pendingCents`, `basis`. Omitted when empty.
   */
  meta?: { [key: string]: object; };
}

export function ListAuthSessionsResponseFromJSON(json: any): ListAuthSessionsResponse {
  return ListAuthSessionsResponseFromJSONTyped(json, false);
}

export function ListAuthSessionsResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListAuthSessionsResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'data': ((json['data'] as Array<any>).map(ListAuthSessionsItemFromJSON)),
    'pagination': !exists(json, 'pagination') ? undefined : PaginationFromJSON(json['pagination']),
    'meta': !exists(json, 'meta') ? undefined : json['meta'],
  };
}

export function ListAuthSessionsResponseToJSON(value?: ListAuthSessionsResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'data': ((value.data as Array<any>).map(ListAuthSessionsItemToJSON)),
    'pagination': PaginationToJSON(value.pagination),
    'meta': value.meta,
  };
}

