import { exists, mapValues } from '../../runtime.ts';
import {
  ListGameBreakUpcomingItem,
  ListGameBreakUpcomingItemFromJSON,
  ListGameBreakUpcomingItemFromJSONTyped,
  ListGameBreakUpcomingItemToJSON,
} from './ListGameBreakUpcomingItem.ts';
import {
  Pagination,
  PaginationFromJSON,
  PaginationFromJSONTyped,
  PaginationToJSON,
} from '../common/Pagination.ts';

/**
 * The canonical collection envelope. The array is ALWAYS under `data`, never under the noun — so one accessor works for every list endpoint.
 */
export interface ListGameBreakUpcomingResponse {
  /**
   * The rows.
   */
  data: Array<ListGameBreakUpcomingItem>;
  pagination?: Pagination;
  /**
   * Endpoint-specific extras that are NOT pagination — e.g. `pendingCents`, `basis`. Omitted when empty.
   */
  meta?: { [key: string]: object; };
}

export function ListGameBreakUpcomingResponseFromJSON(json: any): ListGameBreakUpcomingResponse {
  return ListGameBreakUpcomingResponseFromJSONTyped(json, false);
}

export function ListGameBreakUpcomingResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListGameBreakUpcomingResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'data': ((json['data'] as Array<any>).map(ListGameBreakUpcomingItemFromJSON)),
    'pagination': !exists(json, 'pagination') ? undefined : PaginationFromJSON(json['pagination']),
    'meta': !exists(json, 'meta') ? undefined : json['meta'],
  };
}

export function ListGameBreakUpcomingResponseToJSON(value?: ListGameBreakUpcomingResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'data': ((value.data as Array<any>).map(ListGameBreakUpcomingItemToJSON)),
    'pagination': PaginationToJSON(value.pagination),
    'meta': value.meta,
  };
}

