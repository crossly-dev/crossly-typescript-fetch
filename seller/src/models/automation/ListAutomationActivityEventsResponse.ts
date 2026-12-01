import { exists, mapValues } from '../../runtime.ts';
import {
  ListAutomationActivityEventsItem,
  ListAutomationActivityEventsItemFromJSON,
  ListAutomationActivityEventsItemFromJSONTyped,
  ListAutomationActivityEventsItemToJSON,
} from './ListAutomationActivityEventsItem.ts';
import {
  Pagination,
  PaginationFromJSON,
  PaginationFromJSONTyped,
  PaginationToJSON,
} from '../common/Pagination.ts';

/**
 * The canonical collection envelope. The array is ALWAYS under `data`, never under the noun — so one accessor works for every list endpoint.
 */
export interface ListAutomationActivityEventsResponse {
  /**
   * The rows.
   */
  data: Array<ListAutomationActivityEventsItem>;
  pagination?: Pagination;
  /**
   * Endpoint-specific extras that are NOT pagination — e.g. `pendingCents`, `basis`. Omitted when empty.
   */
  meta?: { [key: string]: object; };
}

export function ListAutomationActivityEventsResponseFromJSON(json: any): ListAutomationActivityEventsResponse {
  return ListAutomationActivityEventsResponseFromJSONTyped(json, false);
}

export function ListAutomationActivityEventsResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListAutomationActivityEventsResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'data': ((json['data'] as Array<any>).map(ListAutomationActivityEventsItemFromJSON)),
    'pagination': !exists(json, 'pagination') ? undefined : PaginationFromJSON(json['pagination']),
    'meta': !exists(json, 'meta') ? undefined : json['meta'],
  };
}

export function ListAutomationActivityEventsResponseToJSON(value?: ListAutomationActivityEventsResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'data': ((value.data as Array<any>).map(ListAutomationActivityEventsItemToJSON)),
    'pagination': PaginationToJSON(value.pagination),
    'meta': value.meta,
  };
}

