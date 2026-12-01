import { exists, mapValues } from '../../runtime.ts';
import {
  ListSpatialStreetsItem,
  ListSpatialStreetsItemFromJSON,
  ListSpatialStreetsItemFromJSONTyped,
  ListSpatialStreetsItemToJSON,
} from './ListSpatialStreetsItem.ts';
import {
  Pagination,
  PaginationFromJSON,
  PaginationFromJSONTyped,
  PaginationToJSON,
} from '../common/Pagination.ts';

/**
 * The canonical collection envelope. The array is ALWAYS under `data`, never under the noun — so one accessor works for every list endpoint.
 */
export interface ListSpatialStreetsResponse {
  /**
   * The rows.
   */
  data: Array<ListSpatialStreetsItem>;
  pagination?: Pagination;
  /**
   * Endpoint-specific extras that are NOT pagination — e.g. `pendingCents`, `basis`. Omitted when empty.
   */
  meta?: { [key: string]: object; };
}

export function ListSpatialStreetsResponseFromJSON(json: any): ListSpatialStreetsResponse {
  return ListSpatialStreetsResponseFromJSONTyped(json, false);
}

export function ListSpatialStreetsResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListSpatialStreetsResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'data': ((json['data'] as Array<any>).map(ListSpatialStreetsItemFromJSON)),
    'pagination': !exists(json, 'pagination') ? undefined : PaginationFromJSON(json['pagination']),
    'meta': !exists(json, 'meta') ? undefined : json['meta'],
  };
}

export function ListSpatialStreetsResponseToJSON(value?: ListSpatialStreetsResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'data': ((value.data as Array<any>).map(ListSpatialStreetsItemToJSON)),
    'pagination': PaginationToJSON(value.pagination),
    'meta': value.meta,
  };
}

