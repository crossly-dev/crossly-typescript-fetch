import { exists, mapValues } from '../../runtime.ts';
import {
  ListStreetStallsItem,
  ListStreetStallsItemFromJSON,
  ListStreetStallsItemFromJSONTyped,
  ListStreetStallsItemToJSON,
} from './ListStreetStallsItem.ts';
import {
  Pagination,
  PaginationFromJSON,
  PaginationFromJSONTyped,
  PaginationToJSON,
} from '../common/Pagination.ts';

/**
 * The canonical collection envelope. The array is ALWAYS under `data`, never under the noun — so one accessor works for every list endpoint.
 */
export interface ListStreetStallsResponse {
  /**
   * The rows.
   */
  data: Array<ListStreetStallsItem>;
  pagination?: Pagination;
  /**
   * Endpoint-specific extras that are NOT pagination — e.g. `pendingCents`, `basis`. Omitted when empty.
   */
  meta?: { [key: string]: object; };
}

export function ListStreetStallsResponseFromJSON(json: any): ListStreetStallsResponse {
  return ListStreetStallsResponseFromJSONTyped(json, false);
}

export function ListStreetStallsResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListStreetStallsResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'data': ((json['data'] as Array<any>).map(ListStreetStallsItemFromJSON)),
    'pagination': !exists(json, 'pagination') ? undefined : PaginationFromJSON(json['pagination']),
    'meta': !exists(json, 'meta') ? undefined : json['meta'],
  };
}

export function ListStreetStallsResponseToJSON(value?: ListStreetStallsResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'data': ((value.data as Array<any>).map(ListStreetStallsItemToJSON)),
    'pagination': PaginationToJSON(value.pagination),
    'meta': value.meta,
  };
}

