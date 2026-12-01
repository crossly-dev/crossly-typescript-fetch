import { exists, mapValues } from '../../runtime.ts';
import {
  ListLocationsItem,
  ListLocationsItemFromJSON,
  ListLocationsItemFromJSONTyped,
  ListLocationsItemToJSON,
} from './ListLocationsItem.ts';
import {
  Pagination,
  PaginationFromJSON,
  PaginationFromJSONTyped,
  PaginationToJSON,
} from '../common/Pagination.ts';

/**
 * The canonical collection envelope. The array is ALWAYS under `data`, never under the noun — so one accessor works for every list endpoint.
 */
export interface ListLocationsResponse {
  /**
   * The rows.
   */
  data: Array<ListLocationsItem>;
  pagination?: Pagination;
  /**
   * Endpoint-specific extras that are NOT pagination — e.g. `pendingCents`, `basis`. Omitted when empty.
   */
  meta?: { [key: string]: object; };
}

export function ListLocationsResponseFromJSON(json: any): ListLocationsResponse {
  return ListLocationsResponseFromJSONTyped(json, false);
}

export function ListLocationsResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListLocationsResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'data': ((json['data'] as Array<any>).map(ListLocationsItemFromJSON)),
    'pagination': !exists(json, 'pagination') ? undefined : PaginationFromJSON(json['pagination']),
    'meta': !exists(json, 'meta') ? undefined : json['meta'],
  };
}

export function ListLocationsResponseToJSON(value?: ListLocationsResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'data': ((value.data as Array<any>).map(ListLocationsItemToJSON)),
    'pagination': PaginationToJSON(value.pagination),
    'meta': value.meta,
  };
}

