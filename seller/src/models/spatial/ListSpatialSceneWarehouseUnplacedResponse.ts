import { exists, mapValues } from '../../runtime.ts';
import {
  ListSpatialSceneWarehouseUnplacedItem,
  ListSpatialSceneWarehouseUnplacedItemFromJSON,
  ListSpatialSceneWarehouseUnplacedItemFromJSONTyped,
  ListSpatialSceneWarehouseUnplacedItemToJSON,
} from './ListSpatialSceneWarehouseUnplacedItem.ts';
import {
  Pagination,
  PaginationFromJSON,
  PaginationFromJSONTyped,
  PaginationToJSON,
} from '../common/Pagination.ts';

/**
 * The canonical collection envelope. The array is ALWAYS under `data`, never under the noun — so one accessor works for every list endpoint.
 */
export interface ListSpatialSceneWarehouseUnplacedResponse {
  /**
   * The rows.
   */
  data: Array<ListSpatialSceneWarehouseUnplacedItem>;
  pagination?: Pagination;
  /**
   * Endpoint-specific extras that are NOT pagination — e.g. `pendingCents`, `basis`. Omitted when empty.
   */
  meta?: { [key: string]: object; };
}

export function ListSpatialSceneWarehouseUnplacedResponseFromJSON(json: any): ListSpatialSceneWarehouseUnplacedResponse {
  return ListSpatialSceneWarehouseUnplacedResponseFromJSONTyped(json, false);
}

export function ListSpatialSceneWarehouseUnplacedResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListSpatialSceneWarehouseUnplacedResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'data': ((json['data'] as Array<any>).map(ListSpatialSceneWarehouseUnplacedItemFromJSON)),
    'pagination': !exists(json, 'pagination') ? undefined : PaginationFromJSON(json['pagination']),
    'meta': !exists(json, 'meta') ? undefined : json['meta'],
  };
}

export function ListSpatialSceneWarehouseUnplacedResponseToJSON(value?: ListSpatialSceneWarehouseUnplacedResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'data': ((value.data as Array<any>).map(ListSpatialSceneWarehouseUnplacedItemToJSON)),
    'pagination': PaginationToJSON(value.pagination),
    'meta': value.meta,
  };
}

