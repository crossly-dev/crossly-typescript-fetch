import { exists, mapValues } from '../../runtime.ts';
import {
  ListInsightByPlatformItem,
  ListInsightByPlatformItemFromJSON,
  ListInsightByPlatformItemFromJSONTyped,
  ListInsightByPlatformItemToJSON,
} from './ListInsightByPlatformItem.ts';
import {
  Pagination,
  PaginationFromJSON,
  PaginationFromJSONTyped,
  PaginationToJSON,
} from './Pagination.ts';

/**
 * The canonical collection envelope. The array is ALWAYS under `data`, never under the noun — so one accessor works for every list endpoint.
 */
export interface ListInsightByPlatformResponse {
  /**
   * The rows.
   */
  data: Array<ListInsightByPlatformItem>;
  pagination?: Pagination;
  /**
   * Endpoint-specific extras that are NOT pagination — e.g. `pendingCents`, `basis`. Omitted when empty.
   */
  meta?: { [key: string]: object; };
}

export function ListInsightByPlatformResponseFromJSON(json: any): ListInsightByPlatformResponse {
  return ListInsightByPlatformResponseFromJSONTyped(json, false);
}

export function ListInsightByPlatformResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListInsightByPlatformResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'data': ((json['data'] as Array<any>).map(ListInsightByPlatformItemFromJSON)),
    'pagination': !exists(json, 'pagination') ? undefined : PaginationFromJSON(json['pagination']),
    'meta': !exists(json, 'meta') ? undefined : json['meta'],
  };
}

export function ListInsightByPlatformResponseToJSON(value?: ListInsightByPlatformResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'data': ((value.data as Array<any>).map(ListInsightByPlatformItemToJSON)),
    'pagination': PaginationToJSON(value.pagination),
    'meta': value.meta,
  };
}

