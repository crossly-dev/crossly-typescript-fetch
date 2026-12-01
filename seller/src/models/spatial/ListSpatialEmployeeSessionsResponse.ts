import { exists, mapValues } from '../../runtime.ts';
import {
  ListSpatialEmployeeSessionsItem,
  ListSpatialEmployeeSessionsItemFromJSON,
  ListSpatialEmployeeSessionsItemFromJSONTyped,
  ListSpatialEmployeeSessionsItemToJSON,
} from './ListSpatialEmployeeSessionsItem.ts';
import {
  Pagination,
  PaginationFromJSON,
  PaginationFromJSONTyped,
  PaginationToJSON,
} from '../common/Pagination.ts';

/**
 * The canonical collection envelope. The array is ALWAYS under `data`, never under the noun — so one accessor works for every list endpoint.
 */
export interface ListSpatialEmployeeSessionsResponse {
  /**
   * The rows.
   */
  data: Array<ListSpatialEmployeeSessionsItem>;
  pagination?: Pagination;
  /**
   * Endpoint-specific extras that are NOT pagination — e.g. `pendingCents`, `basis`. Omitted when empty.
   */
  meta?: { [key: string]: object; };
}

export function ListSpatialEmployeeSessionsResponseFromJSON(json: any): ListSpatialEmployeeSessionsResponse {
  return ListSpatialEmployeeSessionsResponseFromJSONTyped(json, false);
}

export function ListSpatialEmployeeSessionsResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListSpatialEmployeeSessionsResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'data': ((json['data'] as Array<any>).map(ListSpatialEmployeeSessionsItemFromJSON)),
    'pagination': !exists(json, 'pagination') ? undefined : PaginationFromJSON(json['pagination']),
    'meta': !exists(json, 'meta') ? undefined : json['meta'],
  };
}

export function ListSpatialEmployeeSessionsResponseToJSON(value?: ListSpatialEmployeeSessionsResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'data': ((value.data as Array<any>).map(ListSpatialEmployeeSessionsItemToJSON)),
    'pagination': PaginationToJSON(value.pagination),
    'meta': value.meta,
  };
}

