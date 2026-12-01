import { exists, mapValues } from '../../runtime.ts';
import {
  ListRepriceEventsItem,
  ListRepriceEventsItemFromJSON,
  ListRepriceEventsItemFromJSONTyped,
  ListRepriceEventsItemToJSON,
} from './ListRepriceEventsItem.ts';
import {
  Pagination,
  PaginationFromJSON,
  PaginationFromJSONTyped,
  PaginationToJSON,
} from './Pagination.ts';

/**
 * The canonical collection envelope. The array is ALWAYS under `data`, never under the noun — so one accessor works for every list endpoint.
 */
export interface ListRepriceEventsResponse {
  /**
   * The rows.
   */
  data: Array<ListRepriceEventsItem>;
  pagination?: Pagination;
  /**
   * Endpoint-specific extras that are NOT pagination — e.g. `pendingCents`, `basis`. Omitted when empty.
   */
  meta?: { [key: string]: object; };
}

export function ListRepriceEventsResponseFromJSON(json: any): ListRepriceEventsResponse {
  return ListRepriceEventsResponseFromJSONTyped(json, false);
}

export function ListRepriceEventsResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListRepriceEventsResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'data': ((json['data'] as Array<any>).map(ListRepriceEventsItemFromJSON)),
    'pagination': !exists(json, 'pagination') ? undefined : PaginationFromJSON(json['pagination']),
    'meta': !exists(json, 'meta') ? undefined : json['meta'],
  };
}

export function ListRepriceEventsResponseToJSON(value?: ListRepriceEventsResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'data': ((value.data as Array<any>).map(ListRepriceEventsItemToJSON)),
    'pagination': PaginationToJSON(value.pagination),
    'meta': value.meta,
  };
}

