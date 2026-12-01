import { exists, mapValues } from '../../runtime.ts';
import {
  ListApprovalsItem,
  ListApprovalsItemFromJSON,
  ListApprovalsItemFromJSONTyped,
  ListApprovalsItemToJSON,
} from './ListApprovalsItem.ts';
import {
  Pagination,
  PaginationFromJSON,
  PaginationFromJSONTyped,
  PaginationToJSON,
} from '../common/Pagination.ts';

/**
 * The canonical collection envelope. The array is ALWAYS under `data`, never under the noun — so one accessor works for every list endpoint.
 */
export interface ListApprovalsResponse {
  /**
   * The rows.
   */
  data: Array<ListApprovalsItem>;
  pagination?: Pagination;
  /**
   * Endpoint-specific extras that are NOT pagination — e.g. `pendingCents`, `basis`. Omitted when empty.
   */
  meta?: { [key: string]: object; };
}

export function ListApprovalsResponseFromJSON(json: any): ListApprovalsResponse {
  return ListApprovalsResponseFromJSONTyped(json, false);
}

export function ListApprovalsResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListApprovalsResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'data': ((json['data'] as Array<any>).map(ListApprovalsItemFromJSON)),
    'pagination': !exists(json, 'pagination') ? undefined : PaginationFromJSON(json['pagination']),
    'meta': !exists(json, 'meta') ? undefined : json['meta'],
  };
}

export function ListApprovalsResponseToJSON(value?: ListApprovalsResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'data': ((value.data as Array<any>).map(ListApprovalsItemToJSON)),
    'pagination': PaginationToJSON(value.pagination),
    'meta': value.meta,
  };
}

