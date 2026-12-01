import { exists, mapValues } from '../../runtime.ts';
import {
  ListRentalsItem,
  ListRentalsItemFromJSON,
  ListRentalsItemFromJSONTyped,
  ListRentalsItemToJSON,
} from './ListRentalsItem.ts';
import {
  Pagination,
  PaginationFromJSON,
  PaginationFromJSONTyped,
  PaginationToJSON,
} from '../common/Pagination.ts';

/**
 * The canonical collection envelope. The array is ALWAYS under `data`, never under the noun — so one accessor works for every list endpoint.
 */
export interface ListRentalsResponse {
  /**
   * The rows.
   */
  data: Array<ListRentalsItem>;
  pagination?: Pagination;
  /**
   * Endpoint-specific extras that are NOT pagination — e.g. `pendingCents`, `basis`. Omitted when empty.
   */
  meta?: { [key: string]: object; };
}

export function ListRentalsResponseFromJSON(json: any): ListRentalsResponse {
  return ListRentalsResponseFromJSONTyped(json, false);
}

export function ListRentalsResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListRentalsResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'data': ((json['data'] as Array<any>).map(ListRentalsItemFromJSON)),
    'pagination': !exists(json, 'pagination') ? undefined : PaginationFromJSON(json['pagination']),
    'meta': !exists(json, 'meta') ? undefined : json['meta'],
  };
}

export function ListRentalsResponseToJSON(value?: ListRentalsResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'data': ((value.data as Array<any>).map(ListRentalsItemToJSON)),
    'pagination': PaginationToJSON(value.pagination),
    'meta': value.meta,
  };
}

