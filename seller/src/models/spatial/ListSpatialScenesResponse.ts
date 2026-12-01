import { exists, mapValues } from '../../runtime.ts';
import {
  ListSpatialScenesItem,
  ListSpatialScenesItemFromJSON,
  ListSpatialScenesItemFromJSONTyped,
  ListSpatialScenesItemToJSON,
} from './ListSpatialScenesItem.ts';
import {
  Pagination,
  PaginationFromJSON,
  PaginationFromJSONTyped,
  PaginationToJSON,
} from '../common/Pagination.ts';

/**
 * The canonical collection envelope. The array is ALWAYS under `data`, never under the noun — so one accessor works for every list endpoint.
 */
export interface ListSpatialScenesResponse {
  /**
   * The rows.
   */
  data: Array<ListSpatialScenesItem>;
  pagination?: Pagination;
  /**
   * Endpoint-specific extras that are NOT pagination — e.g. `pendingCents`, `basis`. Omitted when empty.
   */
  meta?: { [key: string]: object; };
}

export function ListSpatialScenesResponseFromJSON(json: any): ListSpatialScenesResponse {
  return ListSpatialScenesResponseFromJSONTyped(json, false);
}

export function ListSpatialScenesResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListSpatialScenesResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'data': ((json['data'] as Array<any>).map(ListSpatialScenesItemFromJSON)),
    'pagination': !exists(json, 'pagination') ? undefined : PaginationFromJSON(json['pagination']),
    'meta': !exists(json, 'meta') ? undefined : json['meta'],
  };
}

export function ListSpatialScenesResponseToJSON(value?: ListSpatialScenesResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'data': ((value.data as Array<any>).map(ListSpatialScenesItemToJSON)),
    'pagination': PaginationToJSON(value.pagination),
    'meta': value.meta,
  };
}

