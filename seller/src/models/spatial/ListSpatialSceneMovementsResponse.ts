import { exists, mapValues } from '../../runtime.ts';
import {
  ListSpatialSceneMovementsItem,
  ListSpatialSceneMovementsItemFromJSON,
  ListSpatialSceneMovementsItemFromJSONTyped,
  ListSpatialSceneMovementsItemToJSON,
} from './ListSpatialSceneMovementsItem.ts';
import {
  Pagination,
  PaginationFromJSON,
  PaginationFromJSONTyped,
  PaginationToJSON,
} from '../common/Pagination.ts';

/**
 * The canonical collection envelope. The array is ALWAYS under `data`, never under the noun — so one accessor works for every list endpoint.
 */
export interface ListSpatialSceneMovementsResponse {
  /**
   * The rows.
   */
  data: Array<ListSpatialSceneMovementsItem>;
  pagination?: Pagination;
  /**
   * Endpoint-specific extras that are NOT pagination — e.g. `pendingCents`, `basis`. Omitted when empty.
   */
  meta?: { [key: string]: object; };
}

export function ListSpatialSceneMovementsResponseFromJSON(json: any): ListSpatialSceneMovementsResponse {
  return ListSpatialSceneMovementsResponseFromJSONTyped(json, false);
}

export function ListSpatialSceneMovementsResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListSpatialSceneMovementsResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'data': ((json['data'] as Array<any>).map(ListSpatialSceneMovementsItemFromJSON)),
    'pagination': !exists(json, 'pagination') ? undefined : PaginationFromJSON(json['pagination']),
    'meta': !exists(json, 'meta') ? undefined : json['meta'],
  };
}

export function ListSpatialSceneMovementsResponseToJSON(value?: ListSpatialSceneMovementsResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'data': ((value.data as Array<any>).map(ListSpatialSceneMovementsItemToJSON)),
    'pagination': PaginationToJSON(value.pagination),
    'meta': value.meta,
  };
}

