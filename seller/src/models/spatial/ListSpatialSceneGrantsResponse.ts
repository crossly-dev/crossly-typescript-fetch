import { exists, mapValues } from '../../runtime.ts';
import {
  ListSpatialSceneGrantsItem,
  ListSpatialSceneGrantsItemFromJSON,
  ListSpatialSceneGrantsItemFromJSONTyped,
  ListSpatialSceneGrantsItemToJSON,
} from './ListSpatialSceneGrantsItem.ts';
import {
  Pagination,
  PaginationFromJSON,
  PaginationFromJSONTyped,
  PaginationToJSON,
} from '../common/Pagination.ts';

/**
 * The canonical collection envelope. The array is ALWAYS under `data`, never under the noun — so one accessor works for every list endpoint.
 */
export interface ListSpatialSceneGrantsResponse {
  /**
   * The rows.
   */
  data: Array<ListSpatialSceneGrantsItem>;
  pagination?: Pagination;
  /**
   * Endpoint-specific extras that are NOT pagination — e.g. `pendingCents`, `basis`. Omitted when empty.
   */
  meta?: { [key: string]: object; };
}

export function ListSpatialSceneGrantsResponseFromJSON(json: any): ListSpatialSceneGrantsResponse {
  return ListSpatialSceneGrantsResponseFromJSONTyped(json, false);
}

export function ListSpatialSceneGrantsResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListSpatialSceneGrantsResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'data': ((json['data'] as Array<any>).map(ListSpatialSceneGrantsItemFromJSON)),
    'pagination': !exists(json, 'pagination') ? undefined : PaginationFromJSON(json['pagination']),
    'meta': !exists(json, 'meta') ? undefined : json['meta'],
  };
}

export function ListSpatialSceneGrantsResponseToJSON(value?: ListSpatialSceneGrantsResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'data': ((value.data as Array<any>).map(ListSpatialSceneGrantsItemToJSON)),
    'pagination': PaginationToJSON(value.pagination),
    'meta': value.meta,
  };
}

