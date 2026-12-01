import { exists, mapValues } from '../../runtime.ts';
import {
  ListInboxItem,
  ListInboxItemFromJSON,
  ListInboxItemFromJSONTyped,
  ListInboxItemToJSON,
} from './ListInboxItem.ts';
import {
  Pagination,
  PaginationFromJSON,
  PaginationFromJSONTyped,
  PaginationToJSON,
} from '../common/Pagination.ts';

/**
 * The canonical collection envelope. The array is ALWAYS under `data`, never under the noun — so one accessor works for every list endpoint.
 */
export interface ListInboxResponse {
  /**
   * The rows.
   */
  data: Array<ListInboxItem>;
  pagination?: Pagination;
  /**
   * Endpoint-specific extras that are NOT pagination — e.g. `pendingCents`, `basis`. Omitted when empty.
   */
  meta?: { [key: string]: object; };
}

export function ListInboxResponseFromJSON(json: any): ListInboxResponse {
  return ListInboxResponseFromJSONTyped(json, false);
}

export function ListInboxResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListInboxResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'data': ((json['data'] as Array<any>).map(ListInboxItemFromJSON)),
    'pagination': !exists(json, 'pagination') ? undefined : PaginationFromJSON(json['pagination']),
    'meta': !exists(json, 'meta') ? undefined : json['meta'],
  };
}

export function ListInboxResponseToJSON(value?: ListInboxResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'data': ((value.data as Array<any>).map(ListInboxItemToJSON)),
    'pagination': PaginationToJSON(value.pagination),
    'meta': value.meta,
  };
}

