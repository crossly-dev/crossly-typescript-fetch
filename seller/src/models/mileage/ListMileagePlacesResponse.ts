import { exists, mapValues } from '../../runtime.ts';
import {
  ListMileagePlacesItem,
  ListMileagePlacesItemFromJSON,
  ListMileagePlacesItemFromJSONTyped,
  ListMileagePlacesItemToJSON,
} from './ListMileagePlacesItem.ts';
import {
  Pagination,
  PaginationFromJSON,
  PaginationFromJSONTyped,
  PaginationToJSON,
} from '../common/Pagination.ts';

/**
 * The canonical collection envelope. The array is ALWAYS under `data`, never under the noun — so one accessor works for every list endpoint.
 */
export interface ListMileagePlacesResponse {
  /**
   * The rows.
   */
  data: Array<ListMileagePlacesItem>;
  pagination?: Pagination;
  /**
   * Endpoint-specific extras that are NOT pagination — e.g. `pendingCents`, `basis`. Omitted when empty.
   */
  meta?: { [key: string]: object; };
}

export function ListMileagePlacesResponseFromJSON(json: any): ListMileagePlacesResponse {
  return ListMileagePlacesResponseFromJSONTyped(json, false);
}

export function ListMileagePlacesResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListMileagePlacesResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'data': ((json['data'] as Array<any>).map(ListMileagePlacesItemFromJSON)),
    'pagination': !exists(json, 'pagination') ? undefined : PaginationFromJSON(json['pagination']),
    'meta': !exists(json, 'meta') ? undefined : json['meta'],
  };
}

export function ListMileagePlacesResponseToJSON(value?: ListMileagePlacesResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'data': ((value.data as Array<any>).map(ListMileagePlacesItemToJSON)),
    'pagination': PaginationToJSON(value.pagination),
    'meta': value.meta,
  };
}

