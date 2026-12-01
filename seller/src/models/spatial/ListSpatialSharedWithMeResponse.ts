import { exists, mapValues } from '../../runtime.ts';
import {
  ListSpatialSharedWithMeItem,
  ListSpatialSharedWithMeItemFromJSON,
  ListSpatialSharedWithMeItemFromJSONTyped,
  ListSpatialSharedWithMeItemToJSON,
} from './ListSpatialSharedWithMeItem.ts';
import {
  Pagination,
  PaginationFromJSON,
  PaginationFromJSONTyped,
  PaginationToJSON,
} from '../common/Pagination.ts';

/**
 * The canonical collection envelope. The array is ALWAYS under `data`, never under the noun — so one accessor works for every list endpoint.
 */
export interface ListSpatialSharedWithMeResponse {
  /**
   * The rows.
   */
  data: Array<ListSpatialSharedWithMeItem>;
  pagination?: Pagination;
  /**
   * Endpoint-specific extras that are NOT pagination — e.g. `pendingCents`, `basis`. Omitted when empty.
   */
  meta?: { [key: string]: object; };
}

export function ListSpatialSharedWithMeResponseFromJSON(json: any): ListSpatialSharedWithMeResponse {
  return ListSpatialSharedWithMeResponseFromJSONTyped(json, false);
}

export function ListSpatialSharedWithMeResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListSpatialSharedWithMeResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'data': ((json['data'] as Array<any>).map(ListSpatialSharedWithMeItemFromJSON)),
    'pagination': !exists(json, 'pagination') ? undefined : PaginationFromJSON(json['pagination']),
    'meta': !exists(json, 'meta') ? undefined : json['meta'],
  };
}

export function ListSpatialSharedWithMeResponseToJSON(value?: ListSpatialSharedWithMeResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'data': ((value.data as Array<any>).map(ListSpatialSharedWithMeItemToJSON)),
    'pagination': PaginationToJSON(value.pagination),
    'meta': value.meta,
  };
}

