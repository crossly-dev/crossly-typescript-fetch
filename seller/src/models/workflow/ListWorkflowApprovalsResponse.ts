import { exists, mapValues } from '../../runtime.ts';
import {
  ListWorkflowApprovalsItem,
  ListWorkflowApprovalsItemFromJSON,
  ListWorkflowApprovalsItemFromJSONTyped,
  ListWorkflowApprovalsItemToJSON,
} from './ListWorkflowApprovalsItem.ts';
import {
  Pagination,
  PaginationFromJSON,
  PaginationFromJSONTyped,
  PaginationToJSON,
} from '../common/Pagination.ts';

/**
 * The canonical collection envelope. The array is ALWAYS under `data`, never under the noun — so one accessor works for every list endpoint.
 */
export interface ListWorkflowApprovalsResponse {
  /**
   * The rows.
   */
  data: Array<ListWorkflowApprovalsItem>;
  pagination?: Pagination;
  /**
   * Endpoint-specific extras that are NOT pagination — e.g. `pendingCents`, `basis`. Omitted when empty.
   */
  meta?: { [key: string]: object; };
}

export function ListWorkflowApprovalsResponseFromJSON(json: any): ListWorkflowApprovalsResponse {
  return ListWorkflowApprovalsResponseFromJSONTyped(json, false);
}

export function ListWorkflowApprovalsResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListWorkflowApprovalsResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'data': ((json['data'] as Array<any>).map(ListWorkflowApprovalsItemFromJSON)),
    'pagination': !exists(json, 'pagination') ? undefined : PaginationFromJSON(json['pagination']),
    'meta': !exists(json, 'meta') ? undefined : json['meta'],
  };
}

export function ListWorkflowApprovalsResponseToJSON(value?: ListWorkflowApprovalsResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'data': ((value.data as Array<any>).map(ListWorkflowApprovalsItemToJSON)),
    'pagination': PaginationToJSON(value.pagination),
    'meta': value.meta,
  };
}

