import { exists, mapValues } from '../../runtime.ts';
import {
  ListEmailEventsItem,
  ListEmailEventsItemFromJSON,
  ListEmailEventsItemFromJSONTyped,
  ListEmailEventsItemToJSON,
} from './ListEmailEventsItem.ts';
import {
  Pagination,
  PaginationFromJSON,
  PaginationFromJSONTyped,
  PaginationToJSON,
} from '../common/Pagination.ts';

/**
 * The canonical collection envelope. The array is ALWAYS under `data`, never under the noun — so one accessor works for every list endpoint.
 */
export interface ListEmailEventsResponse {
  /**
   * The rows.
   */
  data: Array<ListEmailEventsItem>;
  pagination?: Pagination;
  /**
   * Endpoint-specific extras that are NOT pagination — e.g. `pendingCents`, `basis`. Omitted when empty.
   */
  meta?: { [key: string]: object; };
}

export function ListEmailEventsResponseFromJSON(json: any): ListEmailEventsResponse {
  return ListEmailEventsResponseFromJSONTyped(json, false);
}

export function ListEmailEventsResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListEmailEventsResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'data': ((json['data'] as Array<any>).map(ListEmailEventsItemFromJSON)),
    'pagination': !exists(json, 'pagination') ? undefined : PaginationFromJSON(json['pagination']),
    'meta': !exists(json, 'meta') ? undefined : json['meta'],
  };
}

export function ListEmailEventsResponseToJSON(value?: ListEmailEventsResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'data': ((value.data as Array<any>).map(ListEmailEventsItemToJSON)),
    'pagination': PaginationToJSON(value.pagination),
    'meta': value.meta,
  };
}

