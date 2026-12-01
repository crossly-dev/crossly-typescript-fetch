import { exists, mapValues } from '../../runtime.ts';
import {
  ListSandboxEventsItem,
  ListSandboxEventsItemFromJSON,
  ListSandboxEventsItemFromJSONTyped,
  ListSandboxEventsItemToJSON,
} from './ListSandboxEventsItem.ts';
import {
  Pagination,
  PaginationFromJSON,
  PaginationFromJSONTyped,
  PaginationToJSON,
} from '../common/Pagination.ts';

/**
 * The canonical collection envelope. The array is ALWAYS under `data`, never under the noun — so one accessor works for every list endpoint.
 */
export interface ListSandboxEventsResponse {
  /**
   * The rows.
   */
  data: Array<ListSandboxEventsItem>;
  pagination?: Pagination;
  /**
   * Endpoint-specific extras that are NOT pagination — e.g. `pendingCents`, `basis`. Omitted when empty.
   */
  meta?: { [key: string]: object; };
}

export function ListSandboxEventsResponseFromJSON(json: any): ListSandboxEventsResponse {
  return ListSandboxEventsResponseFromJSONTyped(json, false);
}

export function ListSandboxEventsResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListSandboxEventsResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'data': ((json['data'] as Array<any>).map(ListSandboxEventsItemFromJSON)),
    'pagination': !exists(json, 'pagination') ? undefined : PaginationFromJSON(json['pagination']),
    'meta': !exists(json, 'meta') ? undefined : json['meta'],
  };
}

export function ListSandboxEventsResponseToJSON(value?: ListSandboxEventsResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'data': ((value.data as Array<any>).map(ListSandboxEventsItemToJSON)),
    'pagination': PaginationToJSON(value.pagination),
    'meta': value.meta,
  };
}

