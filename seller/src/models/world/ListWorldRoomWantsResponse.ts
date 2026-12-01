import { exists, mapValues } from '../../runtime.ts';
import {
  ListWorldRoomWantsItem,
  ListWorldRoomWantsItemFromJSON,
  ListWorldRoomWantsItemFromJSONTyped,
  ListWorldRoomWantsItemToJSON,
} from './ListWorldRoomWantsItem.ts';
import {
  Pagination,
  PaginationFromJSON,
  PaginationFromJSONTyped,
  PaginationToJSON,
} from '../common/Pagination.ts';

/**
 * The canonical collection envelope. The array is ALWAYS under `data`, never under the noun — so one accessor works for every list endpoint.
 */
export interface ListWorldRoomWantsResponse {
  /**
   * The rows.
   */
  data: Array<ListWorldRoomWantsItem>;
  pagination?: Pagination;
  /**
   * Endpoint-specific extras that are NOT pagination — e.g. `pendingCents`, `basis`. Omitted when empty.
   */
  meta?: { [key: string]: object; };
}

export function ListWorldRoomWantsResponseFromJSON(json: any): ListWorldRoomWantsResponse {
  return ListWorldRoomWantsResponseFromJSONTyped(json, false);
}

export function ListWorldRoomWantsResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListWorldRoomWantsResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'data': ((json['data'] as Array<any>).map(ListWorldRoomWantsItemFromJSON)),
    'pagination': !exists(json, 'pagination') ? undefined : PaginationFromJSON(json['pagination']),
    'meta': !exists(json, 'meta') ? undefined : json['meta'],
  };
}

export function ListWorldRoomWantsResponseToJSON(value?: ListWorldRoomWantsResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'data': ((value.data as Array<any>).map(ListWorldRoomWantsItemToJSON)),
    'pagination': PaginationToJSON(value.pagination),
    'meta': value.meta,
  };
}

