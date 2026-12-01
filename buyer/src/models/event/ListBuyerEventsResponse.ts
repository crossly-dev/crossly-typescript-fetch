import { exists, mapValues } from '../../runtime.ts';
import {
  ListBuyerEventsItem,
  ListBuyerEventsItemFromJSON,
  ListBuyerEventsItemFromJSONTyped,
  ListBuyerEventsItemToJSON,
} from './ListBuyerEventsItem.ts';
import {
  Pagination,
  PaginationFromJSON,
  PaginationFromJSONTyped,
  PaginationToJSON,
} from '../common/Pagination.ts';

/**
 * The canonical collection envelope. The array is ALWAYS under `data`, never under the noun — so one accessor works for every list endpoint.
 */
export interface ListBuyerEventsResponse {
  /**
   * The rows.
   */
  data: Array<ListBuyerEventsItem>;
  pagination?: Pagination;
  /**
   * Endpoint-specific extras that are NOT pagination — e.g. `pendingCents`, `basis`. Omitted when empty.
   */
  meta?: { [key: string]: object; };
}

export function ListBuyerEventsResponseFromJSON(json: any): ListBuyerEventsResponse {
  return ListBuyerEventsResponseFromJSONTyped(json, false);
}

export function ListBuyerEventsResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListBuyerEventsResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'data': ((json['data'] as Array<any>).map(ListBuyerEventsItemFromJSON)),
    'pagination': !exists(json, 'pagination') ? undefined : PaginationFromJSON(json['pagination']),
    'meta': !exists(json, 'meta') ? undefined : json['meta'],
  };
}

export function ListBuyerEventsResponseToJSON(value?: ListBuyerEventsResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'data': ((value.data as Array<any>).map(ListBuyerEventsItemToJSON)),
    'pagination': PaginationToJSON(value.pagination),
    'meta': value.meta,
  };
}

