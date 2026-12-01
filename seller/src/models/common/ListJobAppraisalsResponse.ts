import { exists, mapValues } from '../../runtime.ts';
import {
  ListJobAppraisalsItem,
  ListJobAppraisalsItemFromJSON,
  ListJobAppraisalsItemFromJSONTyped,
  ListJobAppraisalsItemToJSON,
} from './ListJobAppraisalsItem.ts';
import {
  Pagination,
  PaginationFromJSON,
  PaginationFromJSONTyped,
  PaginationToJSON,
} from './Pagination.ts';

/**
 * The canonical collection envelope. The array is ALWAYS under `data`, never under the noun — so one accessor works for every list endpoint.
 */
export interface ListJobAppraisalsResponse {
  /**
   * The rows.
   */
  data: Array<ListJobAppraisalsItem>;
  pagination?: Pagination;
  /**
   * Endpoint-specific extras that are NOT pagination — e.g. `pendingCents`, `basis`. Omitted when empty.
   */
  meta?: { [key: string]: object; };
}

export function ListJobAppraisalsResponseFromJSON(json: any): ListJobAppraisalsResponse {
  return ListJobAppraisalsResponseFromJSONTyped(json, false);
}

export function ListJobAppraisalsResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListJobAppraisalsResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'data': ((json['data'] as Array<any>).map(ListJobAppraisalsItemFromJSON)),
    'pagination': !exists(json, 'pagination') ? undefined : PaginationFromJSON(json['pagination']),
    'meta': !exists(json, 'meta') ? undefined : json['meta'],
  };
}

export function ListJobAppraisalsResponseToJSON(value?: ListJobAppraisalsResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'data': ((value.data as Array<any>).map(ListJobAppraisalsItemToJSON)),
    'pagination': PaginationToJSON(value.pagination),
    'meta': value.meta,
  };
}

