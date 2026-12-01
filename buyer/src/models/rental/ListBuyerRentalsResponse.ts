import { exists, mapValues } from '../../runtime.ts';
import {
  ListBuyerRentalsItem,
  ListBuyerRentalsItemFromJSON,
  ListBuyerRentalsItemFromJSONTyped,
  ListBuyerRentalsItemToJSON,
} from './ListBuyerRentalsItem.ts';
import {
  Pagination,
  PaginationFromJSON,
  PaginationFromJSONTyped,
  PaginationToJSON,
} from '../common/Pagination.ts';

/**
 * The canonical collection envelope. The array is ALWAYS under `data`, never under the noun — so one accessor works for every list endpoint.
 */
export interface ListBuyerRentalsResponse {
  /**
   * The rows.
   */
  data: Array<ListBuyerRentalsItem>;
  pagination?: Pagination;
  /**
   * Endpoint-specific extras that are NOT pagination — e.g. `pendingCents`, `basis`. Omitted when empty.
   */
  meta?: { [key: string]: object; };
}

export function ListBuyerRentalsResponseFromJSON(json: any): ListBuyerRentalsResponse {
  return ListBuyerRentalsResponseFromJSONTyped(json, false);
}

export function ListBuyerRentalsResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListBuyerRentalsResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'data': ((json['data'] as Array<any>).map(ListBuyerRentalsItemFromJSON)),
    'pagination': !exists(json, 'pagination') ? undefined : PaginationFromJSON(json['pagination']),
    'meta': !exists(json, 'meta') ? undefined : json['meta'],
  };
}

export function ListBuyerRentalsResponseToJSON(value?: ListBuyerRentalsResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'data': ((value.data as Array<any>).map(ListBuyerRentalsItemToJSON)),
    'pagination': PaginationToJSON(value.pagination),
    'meta': value.meta,
  };
}

