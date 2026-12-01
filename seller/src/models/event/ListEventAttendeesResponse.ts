import { exists, mapValues } from '../../runtime.ts';
import {
  ListEventAttendeesItem,
  ListEventAttendeesItemFromJSON,
  ListEventAttendeesItemFromJSONTyped,
  ListEventAttendeesItemToJSON,
} from './ListEventAttendeesItem.ts';
import {
  Pagination,
  PaginationFromJSON,
  PaginationFromJSONTyped,
  PaginationToJSON,
} from '../common/Pagination.ts';

/**
 * The canonical collection envelope. The array is ALWAYS under `data`, never under the noun — so one accessor works for every list endpoint.
 */
export interface ListEventAttendeesResponse {
  /**
   * The rows.
   */
  data: Array<ListEventAttendeesItem>;
  pagination?: Pagination;
  /**
   * Endpoint-specific extras that are NOT pagination — e.g. `pendingCents`, `basis`. Omitted when empty.
   */
  meta?: { [key: string]: object; };
}

export function ListEventAttendeesResponseFromJSON(json: any): ListEventAttendeesResponse {
  return ListEventAttendeesResponseFromJSONTyped(json, false);
}

export function ListEventAttendeesResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListEventAttendeesResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'data': ((json['data'] as Array<any>).map(ListEventAttendeesItemFromJSON)),
    'pagination': !exists(json, 'pagination') ? undefined : PaginationFromJSON(json['pagination']),
    'meta': !exists(json, 'meta') ? undefined : json['meta'],
  };
}

export function ListEventAttendeesResponseToJSON(value?: ListEventAttendeesResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'data': ((value.data as Array<any>).map(ListEventAttendeesItemToJSON)),
    'pagination': PaginationToJSON(value.pagination),
    'meta': value.meta,
  };
}

