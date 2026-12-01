import { exists, mapValues } from '../../runtime.ts';
import {
  ListSourceSyncEventsItem,
  ListSourceSyncEventsItemFromJSON,
  ListSourceSyncEventsItemFromJSONTyped,
  ListSourceSyncEventsItemToJSON,
} from './ListSourceSyncEventsItem.ts';
import {
  Pagination,
  PaginationFromJSON,
  PaginationFromJSONTyped,
  PaginationToJSON,
} from '../common/Pagination.ts';

/**
 * The canonical collection envelope. The array is ALWAYS under `data`, never under the noun — so one accessor works for every list endpoint.
 */
export interface ListSourceSyncEventsResponse {
  /**
   * The rows.
   */
  data: Array<ListSourceSyncEventsItem>;
  pagination?: Pagination;
  /**
   * Endpoint-specific extras that are NOT pagination — e.g. `pendingCents`, `basis`. Omitted when empty.
   */
  meta?: { [key: string]: object; };
}

export function ListSourceSyncEventsResponseFromJSON(json: any): ListSourceSyncEventsResponse {
  return ListSourceSyncEventsResponseFromJSONTyped(json, false);
}

export function ListSourceSyncEventsResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListSourceSyncEventsResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'data': ((json['data'] as Array<any>).map(ListSourceSyncEventsItemFromJSON)),
    'pagination': !exists(json, 'pagination') ? undefined : PaginationFromJSON(json['pagination']),
    'meta': !exists(json, 'meta') ? undefined : json['meta'],
  };
}

export function ListSourceSyncEventsResponseToJSON(value?: ListSourceSyncEventsResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'data': ((value.data as Array<any>).map(ListSourceSyncEventsItemToJSON)),
    'pagination': PaginationToJSON(value.pagination),
    'meta': value.meta,
  };
}

