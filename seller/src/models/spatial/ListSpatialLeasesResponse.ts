import { exists, mapValues } from '../../runtime.ts';
import {
  ListSpatialLeasesItem,
  ListSpatialLeasesItemFromJSON,
  ListSpatialLeasesItemFromJSONTyped,
  ListSpatialLeasesItemToJSON,
} from './ListSpatialLeasesItem.ts';
import {
  Pagination,
  PaginationFromJSON,
  PaginationFromJSONTyped,
  PaginationToJSON,
} from '../common/Pagination.ts';

/**
 * The canonical collection envelope. The array is ALWAYS under `data`, never under the noun — so one accessor works for every list endpoint.
 */
export interface ListSpatialLeasesResponse {
  /**
   * The rows.
   */
  data: Array<ListSpatialLeasesItem>;
  pagination?: Pagination;
  /**
   * Endpoint-specific extras that are NOT pagination — e.g. `pendingCents`, `basis`. Omitted when empty.
   */
  meta?: { [key: string]: object; };
}

export function ListSpatialLeasesResponseFromJSON(json: any): ListSpatialLeasesResponse {
  return ListSpatialLeasesResponseFromJSONTyped(json, false);
}

export function ListSpatialLeasesResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListSpatialLeasesResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'data': ((json['data'] as Array<any>).map(ListSpatialLeasesItemFromJSON)),
    'pagination': !exists(json, 'pagination') ? undefined : PaginationFromJSON(json['pagination']),
    'meta': !exists(json, 'meta') ? undefined : json['meta'],
  };
}

export function ListSpatialLeasesResponseToJSON(value?: ListSpatialLeasesResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'data': ((value.data as Array<any>).map(ListSpatialLeasesItemToJSON)),
    'pagination': PaginationToJSON(value.pagination),
    'meta': value.meta,
  };
}

