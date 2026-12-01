import { exists, mapValues } from '../../runtime.ts';
import {
  ListSourceSyncItem,
  ListSourceSyncItemFromJSON,
  ListSourceSyncItemFromJSONTyped,
  ListSourceSyncItemToJSON,
} from './ListSourceSyncItem.ts';
import {
  Pagination,
  PaginationFromJSON,
  PaginationFromJSONTyped,
  PaginationToJSON,
} from '../common/Pagination.ts';

/**
 * The canonical collection envelope. The array is ALWAYS under `data`, never under the noun — so one accessor works for every list endpoint.
 */
export interface ListSourceSyncResponse {
  /**
   * The rows.
   */
  data: Array<ListSourceSyncItem>;
  pagination?: Pagination;
  /**
   * Endpoint-specific extras that are NOT pagination — e.g. `pendingCents`, `basis`. Omitted when empty.
   */
  meta?: { [key: string]: object; };
}

export function ListSourceSyncResponseFromJSON(json: any): ListSourceSyncResponse {
  return ListSourceSyncResponseFromJSONTyped(json, false);
}

export function ListSourceSyncResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListSourceSyncResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'data': ((json['data'] as Array<any>).map(ListSourceSyncItemFromJSON)),
    'pagination': !exists(json, 'pagination') ? undefined : PaginationFromJSON(json['pagination']),
    'meta': !exists(json, 'meta') ? undefined : json['meta'],
  };
}

export function ListSourceSyncResponseToJSON(value?: ListSourceSyncResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'data': ((value.data as Array<any>).map(ListSourceSyncItemToJSON)),
    'pagination': PaginationToJSON(value.pagination),
    'meta': value.meta,
  };
}

