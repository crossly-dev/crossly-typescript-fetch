import { exists, mapValues } from '../../runtime.ts';
import {
  ListRentalOffersItem,
  ListRentalOffersItemFromJSON,
  ListRentalOffersItemFromJSONTyped,
  ListRentalOffersItemToJSON,
} from './ListRentalOffersItem.ts';
import {
  Pagination,
  PaginationFromJSON,
  PaginationFromJSONTyped,
  PaginationToJSON,
} from '../common/Pagination.ts';

/**
 * The canonical collection envelope. The array is ALWAYS under `data`, never under the noun — so one accessor works for every list endpoint.
 */
export interface ListRentalOffersResponse {
  /**
   * The rows.
   */
  data: Array<ListRentalOffersItem>;
  pagination?: Pagination;
  /**
   * Endpoint-specific extras that are NOT pagination — e.g. `pendingCents`, `basis`. Omitted when empty.
   */
  meta?: { [key: string]: object; };
}

export function ListRentalOffersResponseFromJSON(json: any): ListRentalOffersResponse {
  return ListRentalOffersResponseFromJSONTyped(json, false);
}

export function ListRentalOffersResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListRentalOffersResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'data': ((json['data'] as Array<any>).map(ListRentalOffersItemFromJSON)),
    'pagination': !exists(json, 'pagination') ? undefined : PaginationFromJSON(json['pagination']),
    'meta': !exists(json, 'meta') ? undefined : json['meta'],
  };
}

export function ListRentalOffersResponseToJSON(value?: ListRentalOffersResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'data': ((value.data as Array<any>).map(ListRentalOffersItemToJSON)),
    'pagination': PaginationToJSON(value.pagination),
    'meta': value.meta,
  };
}

