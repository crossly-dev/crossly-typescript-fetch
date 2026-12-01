import { exists, mapValues } from '../../runtime.ts';
import {
  ListConnectionsItem,
  ListConnectionsItemFromJSON,
  ListConnectionsItemFromJSONTyped,
  ListConnectionsItemToJSON,
} from './ListConnectionsItem.ts';
import {
  Pagination,
  PaginationFromJSON,
  PaginationFromJSONTyped,
  PaginationToJSON,
} from '../common/Pagination.ts';

/**
 * The canonical collection envelope. The array is ALWAYS under `data`, never under the noun — so one accessor works for every list endpoint.
 */
export interface ListConnectionsResponse {
  /**
   * The rows.
   */
  data: Array<ListConnectionsItem>;
  pagination?: Pagination;
  /**
   * Endpoint-specific extras that are NOT pagination — e.g. `pendingCents`, `basis`. Omitted when empty.
   */
  meta?: { [key: string]: object; };
}

export function ListConnectionsResponseFromJSON(json: any): ListConnectionsResponse {
  return ListConnectionsResponseFromJSONTyped(json, false);
}

export function ListConnectionsResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListConnectionsResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'data': ((json['data'] as Array<any>).map(ListConnectionsItemFromJSON)),
    'pagination': !exists(json, 'pagination') ? undefined : PaginationFromJSON(json['pagination']),
    'meta': !exists(json, 'meta') ? undefined : json['meta'],
  };
}

export function ListConnectionsResponseToJSON(value?: ListConnectionsResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'data': ((value.data as Array<any>).map(ListConnectionsItemToJSON)),
    'pagination': PaginationToJSON(value.pagination),
    'meta': value.meta,
  };
}

