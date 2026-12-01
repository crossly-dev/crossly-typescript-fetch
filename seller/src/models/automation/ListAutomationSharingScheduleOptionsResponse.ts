import { exists, mapValues } from '../../runtime.ts';
import {
  ListAutomationSharingScheduleOptionsItem,
  ListAutomationSharingScheduleOptionsItemFromJSON,
  ListAutomationSharingScheduleOptionsItemFromJSONTyped,
  ListAutomationSharingScheduleOptionsItemToJSON,
} from './ListAutomationSharingScheduleOptionsItem.ts';
import {
  Pagination,
  PaginationFromJSON,
  PaginationFromJSONTyped,
  PaginationToJSON,
} from '../common/Pagination.ts';

/**
 * The canonical collection envelope. The array is ALWAYS under `data`, never under the noun — so one accessor works for every list endpoint.
 */
export interface ListAutomationSharingScheduleOptionsResponse {
  /**
   * The rows.
   */
  data: Array<ListAutomationSharingScheduleOptionsItem>;
  pagination?: Pagination;
  /**
   * Endpoint-specific extras that are NOT pagination — e.g. `pendingCents`, `basis`. Omitted when empty.
   */
  meta?: { [key: string]: object; };
}

export function ListAutomationSharingScheduleOptionsResponseFromJSON(json: any): ListAutomationSharingScheduleOptionsResponse {
  return ListAutomationSharingScheduleOptionsResponseFromJSONTyped(json, false);
}

export function ListAutomationSharingScheduleOptionsResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListAutomationSharingScheduleOptionsResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'data': ((json['data'] as Array<any>).map(ListAutomationSharingScheduleOptionsItemFromJSON)),
    'pagination': !exists(json, 'pagination') ? undefined : PaginationFromJSON(json['pagination']),
    'meta': !exists(json, 'meta') ? undefined : json['meta'],
  };
}

export function ListAutomationSharingScheduleOptionsResponseToJSON(value?: ListAutomationSharingScheduleOptionsResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'data': ((value.data as Array<any>).map(ListAutomationSharingScheduleOptionsItemToJSON)),
    'pagination': PaginationToJSON(value.pagination),
    'meta': value.meta,
  };
}

