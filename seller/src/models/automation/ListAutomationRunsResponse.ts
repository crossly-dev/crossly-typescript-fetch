import { exists, mapValues } from '../../runtime.ts';
import {
  ListAutomationRunsItem,
  ListAutomationRunsItemFromJSON,
  ListAutomationRunsItemFromJSONTyped,
  ListAutomationRunsItemToJSON,
} from './ListAutomationRunsItem.ts';
import {
  Pagination,
  PaginationFromJSON,
  PaginationFromJSONTyped,
  PaginationToJSON,
} from '../common/Pagination.ts';

/**
 * The canonical collection envelope. The array is ALWAYS under `data`, never under the noun — so one accessor works for every list endpoint.
 */
export interface ListAutomationRunsResponse {
  /**
   * The rows.
   */
  data: Array<ListAutomationRunsItem>;
  pagination?: Pagination;
  /**
   * Endpoint-specific extras that are NOT pagination — e.g. `pendingCents`, `basis`. Omitted when empty.
   */
  meta?: { [key: string]: object; };
}

export function ListAutomationRunsResponseFromJSON(json: any): ListAutomationRunsResponse {
  return ListAutomationRunsResponseFromJSONTyped(json, false);
}

export function ListAutomationRunsResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListAutomationRunsResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'data': ((json['data'] as Array<any>).map(ListAutomationRunsItemFromJSON)),
    'pagination': !exists(json, 'pagination') ? undefined : PaginationFromJSON(json['pagination']),
    'meta': !exists(json, 'meta') ? undefined : json['meta'],
  };
}

export function ListAutomationRunsResponseToJSON(value?: ListAutomationRunsResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'data': ((value.data as Array<any>).map(ListAutomationRunsItemToJSON)),
    'pagination': PaginationToJSON(value.pagination),
    'meta': value.meta,
  };
}

