import { exists, mapValues } from '../../runtime.ts';
import {
  ListWorldRecentItem,
  ListWorldRecentItemFromJSON,
  ListWorldRecentItemFromJSONTyped,
  ListWorldRecentItemToJSON,
} from './ListWorldRecentItem.ts';
import {
  Pagination,
  PaginationFromJSON,
  PaginationFromJSONTyped,
  PaginationToJSON,
} from '../common/Pagination.ts';

/**
 * The canonical collection envelope. The array is ALWAYS under `data`, never under the noun — so one accessor works for every list endpoint.
 */
export interface ListWorldRecentResponse {
  /**
   * The rows.
   */
  data: Array<ListWorldRecentItem>;
  pagination?: Pagination;
  /**
   * Endpoint-specific extras that are NOT pagination — e.g. `pendingCents`, `basis`. Omitted when empty.
   */
  meta?: { [key: string]: object; };
}

export function ListWorldRecentResponseFromJSON(json: any): ListWorldRecentResponse {
  return ListWorldRecentResponseFromJSONTyped(json, false);
}

export function ListWorldRecentResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListWorldRecentResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'data': ((json['data'] as Array<any>).map(ListWorldRecentItemFromJSON)),
    'pagination': !exists(json, 'pagination') ? undefined : PaginationFromJSON(json['pagination']),
    'meta': !exists(json, 'meta') ? undefined : json['meta'],
  };
}

export function ListWorldRecentResponseToJSON(value?: ListWorldRecentResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'data': ((value.data as Array<any>).map(ListWorldRecentItemToJSON)),
    'pagination': PaginationToJSON(value.pagination),
    'meta': value.meta,
  };
}

