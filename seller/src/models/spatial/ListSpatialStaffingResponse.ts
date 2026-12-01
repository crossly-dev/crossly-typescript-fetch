import { exists, mapValues } from '../../runtime.ts';
import {
  ListSpatialStaffingItem,
  ListSpatialStaffingItemFromJSON,
  ListSpatialStaffingItemFromJSONTyped,
  ListSpatialStaffingItemToJSON,
} from './ListSpatialStaffingItem.ts';
import {
  Pagination,
  PaginationFromJSON,
  PaginationFromJSONTyped,
  PaginationToJSON,
} from '../common/Pagination.ts';

/**
 * The canonical collection envelope. The array is ALWAYS under `data`, never under the noun — so one accessor works for every list endpoint.
 */
export interface ListSpatialStaffingResponse {
  /**
   * The rows.
   */
  data: Array<ListSpatialStaffingItem>;
  pagination?: Pagination;
  /**
   * Endpoint-specific extras that are NOT pagination — e.g. `pendingCents`, `basis`. Omitted when empty.
   */
  meta?: { [key: string]: object; };
}

export function ListSpatialStaffingResponseFromJSON(json: any): ListSpatialStaffingResponse {
  return ListSpatialStaffingResponseFromJSONTyped(json, false);
}

export function ListSpatialStaffingResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListSpatialStaffingResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'data': ((json['data'] as Array<any>).map(ListSpatialStaffingItemFromJSON)),
    'pagination': !exists(json, 'pagination') ? undefined : PaginationFromJSON(json['pagination']),
    'meta': !exists(json, 'meta') ? undefined : json['meta'],
  };
}

export function ListSpatialStaffingResponseToJSON(value?: ListSpatialStaffingResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'data': ((value.data as Array<any>).map(ListSpatialStaffingItemToJSON)),
    'pagination': PaginationToJSON(value.pagination),
    'meta': value.meta,
  };
}

