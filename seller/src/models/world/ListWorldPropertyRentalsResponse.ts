import { exists, mapValues } from '../../runtime.ts';
import {
  ListWorldPropertyRentalsItem,
  ListWorldPropertyRentalsItemFromJSON,
  ListWorldPropertyRentalsItemFromJSONTyped,
  ListWorldPropertyRentalsItemToJSON,
} from './ListWorldPropertyRentalsItem.ts';
import {
  Pagination,
  PaginationFromJSON,
  PaginationFromJSONTyped,
  PaginationToJSON,
} from '../common/Pagination.ts';

/**
 * The canonical collection envelope. The array is ALWAYS under `data`, never under the noun — so one accessor works for every list endpoint.
 */
export interface ListWorldPropertyRentalsResponse {
  /**
   * The rows.
   */
  data: Array<ListWorldPropertyRentalsItem>;
  pagination?: Pagination;
  /**
   * Endpoint-specific extras that are NOT pagination — e.g. `pendingCents`, `basis`. Omitted when empty.
   */
  meta?: { [key: string]: object; };
}

export function ListWorldPropertyRentalsResponseFromJSON(json: any): ListWorldPropertyRentalsResponse {
  return ListWorldPropertyRentalsResponseFromJSONTyped(json, false);
}

export function ListWorldPropertyRentalsResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListWorldPropertyRentalsResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'data': ((json['data'] as Array<any>).map(ListWorldPropertyRentalsItemFromJSON)),
    'pagination': !exists(json, 'pagination') ? undefined : PaginationFromJSON(json['pagination']),
    'meta': !exists(json, 'meta') ? undefined : json['meta'],
  };
}

export function ListWorldPropertyRentalsResponseToJSON(value?: ListWorldPropertyRentalsResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'data': ((value.data as Array<any>).map(ListWorldPropertyRentalsItemToJSON)),
    'pagination': PaginationToJSON(value.pagination),
    'meta': value.meta,
  };
}

