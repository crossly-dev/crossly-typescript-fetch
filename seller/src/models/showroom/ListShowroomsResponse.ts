import { exists, mapValues } from '../../runtime.ts';
import {
  ListShowroomsItem,
  ListShowroomsItemFromJSON,
  ListShowroomsItemFromJSONTyped,
  ListShowroomsItemToJSON,
} from './ListShowroomsItem.ts';
import {
  Pagination,
  PaginationFromJSON,
  PaginationFromJSONTyped,
  PaginationToJSON,
} from '../common/Pagination.ts';

/**
 * The canonical collection envelope. The array is ALWAYS under `data`, never under the noun — so one accessor works for every list endpoint.
 */
export interface ListShowroomsResponse {
  /**
   * The rows.
   */
  data: Array<ListShowroomsItem>;
  pagination?: Pagination;
  /**
   * Endpoint-specific extras that are NOT pagination — e.g. `pendingCents`, `basis`. Omitted when empty.
   */
  meta?: { [key: string]: object; };
}

export function ListShowroomsResponseFromJSON(json: any): ListShowroomsResponse {
  return ListShowroomsResponseFromJSONTyped(json, false);
}

export function ListShowroomsResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListShowroomsResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'data': ((json['data'] as Array<any>).map(ListShowroomsItemFromJSON)),
    'pagination': !exists(json, 'pagination') ? undefined : PaginationFromJSON(json['pagination']),
    'meta': !exists(json, 'meta') ? undefined : json['meta'],
  };
}

export function ListShowroomsResponseToJSON(value?: ListShowroomsResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'data': ((value.data as Array<any>).map(ListShowroomsItemToJSON)),
    'pagination': PaginationToJSON(value.pagination),
    'meta': value.meta,
  };
}

