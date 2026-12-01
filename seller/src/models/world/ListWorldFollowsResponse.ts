import { exists, mapValues } from '../../runtime.ts';
import {
  ListWorldFollowsItem,
  ListWorldFollowsItemFromJSON,
  ListWorldFollowsItemFromJSONTyped,
  ListWorldFollowsItemToJSON,
} from './ListWorldFollowsItem.ts';
import {
  Pagination,
  PaginationFromJSON,
  PaginationFromJSONTyped,
  PaginationToJSON,
} from '../common/Pagination.ts';

/**
 * The canonical collection envelope. The array is ALWAYS under `data`, never under the noun — so one accessor works for every list endpoint.
 */
export interface ListWorldFollowsResponse {
  /**
   * The rows.
   */
  data: Array<ListWorldFollowsItem>;
  pagination?: Pagination;
  /**
   * Endpoint-specific extras that are NOT pagination — e.g. `pendingCents`, `basis`. Omitted when empty.
   */
  meta?: { [key: string]: object; };
}

export function ListWorldFollowsResponseFromJSON(json: any): ListWorldFollowsResponse {
  return ListWorldFollowsResponseFromJSONTyped(json, false);
}

export function ListWorldFollowsResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListWorldFollowsResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'data': ((json['data'] as Array<any>).map(ListWorldFollowsItemFromJSON)),
    'pagination': !exists(json, 'pagination') ? undefined : PaginationFromJSON(json['pagination']),
    'meta': !exists(json, 'meta') ? undefined : json['meta'],
  };
}

export function ListWorldFollowsResponseToJSON(value?: ListWorldFollowsResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'data': ((value.data as Array<any>).map(ListWorldFollowsItemToJSON)),
    'pagination': PaginationToJSON(value.pagination),
    'meta': value.meta,
  };
}

