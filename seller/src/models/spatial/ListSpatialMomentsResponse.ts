import { exists, mapValues } from '../../runtime.ts';
import {
  ListSpatialMomentsItem,
  ListSpatialMomentsItemFromJSON,
  ListSpatialMomentsItemFromJSONTyped,
  ListSpatialMomentsItemToJSON,
} from './ListSpatialMomentsItem.ts';
import {
  Pagination,
  PaginationFromJSON,
  PaginationFromJSONTyped,
  PaginationToJSON,
} from '../common/Pagination.ts';

/**
 * The canonical collection envelope. The array is ALWAYS under `data`, never under the noun — so one accessor works for every list endpoint.
 */
export interface ListSpatialMomentsResponse {
  /**
   * The rows.
   */
  data: Array<ListSpatialMomentsItem>;
  pagination?: Pagination;
  /**
   * Endpoint-specific extras that are NOT pagination — e.g. `pendingCents`, `basis`. Omitted when empty.
   */
  meta?: { [key: string]: object; };
}

export function ListSpatialMomentsResponseFromJSON(json: any): ListSpatialMomentsResponse {
  return ListSpatialMomentsResponseFromJSONTyped(json, false);
}

export function ListSpatialMomentsResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListSpatialMomentsResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'data': ((json['data'] as Array<any>).map(ListSpatialMomentsItemFromJSON)),
    'pagination': !exists(json, 'pagination') ? undefined : PaginationFromJSON(json['pagination']),
    'meta': !exists(json, 'meta') ? undefined : json['meta'],
  };
}

export function ListSpatialMomentsResponseToJSON(value?: ListSpatialMomentsResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'data': ((value.data as Array<any>).map(ListSpatialMomentsItemToJSON)),
    'pagination': PaginationToJSON(value.pagination),
    'meta': value.meta,
  };
}

