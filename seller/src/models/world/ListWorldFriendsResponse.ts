import { exists, mapValues } from '../../runtime.ts';
import {
  ListWorldFriendsItem,
  ListWorldFriendsItemFromJSON,
  ListWorldFriendsItemFromJSONTyped,
  ListWorldFriendsItemToJSON,
} from './ListWorldFriendsItem.ts';
import {
  Pagination,
  PaginationFromJSON,
  PaginationFromJSONTyped,
  PaginationToJSON,
} from '../common/Pagination.ts';

/**
 * The canonical collection envelope. The array is ALWAYS under `data`, never under the noun — so one accessor works for every list endpoint.
 */
export interface ListWorldFriendsResponse {
  /**
   * The rows.
   */
  data: Array<ListWorldFriendsItem>;
  pagination?: Pagination;
  /**
   * Endpoint-specific extras that are NOT pagination — e.g. `pendingCents`, `basis`. Omitted when empty.
   */
  meta?: { [key: string]: object; };
}

export function ListWorldFriendsResponseFromJSON(json: any): ListWorldFriendsResponse {
  return ListWorldFriendsResponseFromJSONTyped(json, false);
}

export function ListWorldFriendsResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListWorldFriendsResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'data': ((json['data'] as Array<any>).map(ListWorldFriendsItemFromJSON)),
    'pagination': !exists(json, 'pagination') ? undefined : PaginationFromJSON(json['pagination']),
    'meta': !exists(json, 'meta') ? undefined : json['meta'],
  };
}

export function ListWorldFriendsResponseToJSON(value?: ListWorldFriendsResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'data': ((value.data as Array<any>).map(ListWorldFriendsItemToJSON)),
    'pagination': PaginationToJSON(value.pagination),
    'meta': value.meta,
  };
}

