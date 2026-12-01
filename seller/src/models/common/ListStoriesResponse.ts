import { exists, mapValues } from '../../runtime.ts';
import {
  ListStoriesItem,
  ListStoriesItemFromJSON,
  ListStoriesItemFromJSONTyped,
  ListStoriesItemToJSON,
} from './ListStoriesItem.ts';
import {
  Pagination,
  PaginationFromJSON,
  PaginationFromJSONTyped,
  PaginationToJSON,
} from './Pagination.ts';

/**
 * The canonical collection envelope. The array is ALWAYS under `data`, never under the noun — so one accessor works for every list endpoint.
 */
export interface ListStoriesResponse {
  /**
   * The rows.
   */
  data: Array<ListStoriesItem>;
  pagination?: Pagination;
  /**
   * Endpoint-specific extras that are NOT pagination — e.g. `pendingCents`, `basis`. Omitted when empty.
   */
  meta?: { [key: string]: object; };
}

export function ListStoriesResponseFromJSON(json: any): ListStoriesResponse {
  return ListStoriesResponseFromJSONTyped(json, false);
}

export function ListStoriesResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListStoriesResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'data': ((json['data'] as Array<any>).map(ListStoriesItemFromJSON)),
    'pagination': !exists(json, 'pagination') ? undefined : PaginationFromJSON(json['pagination']),
    'meta': !exists(json, 'meta') ? undefined : json['meta'],
  };
}

export function ListStoriesResponseToJSON(value?: ListStoriesResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'data': ((value.data as Array<any>).map(ListStoriesItemToJSON)),
    'pagination': PaginationToJSON(value.pagination),
    'meta': value.meta,
  };
}

