import { exists, mapValues } from '../../runtime.ts';
import {
  ListWorkflowsItem,
  ListWorkflowsItemFromJSON,
  ListWorkflowsItemFromJSONTyped,
  ListWorkflowsItemToJSON,
} from './ListWorkflowsItem.ts';
import {
  Pagination,
  PaginationFromJSON,
  PaginationFromJSONTyped,
  PaginationToJSON,
} from '../common/Pagination.ts';

/**
 * The canonical collection envelope. The array is ALWAYS under `data`, never under the noun — so one accessor works for every list endpoint.
 */
export interface ListWorkflowsResponse {
  /**
   * The rows.
   */
  data: Array<ListWorkflowsItem>;
  pagination?: Pagination;
  /**
   * Endpoint-specific extras that are NOT pagination — e.g. `pendingCents`, `basis`. Omitted when empty.
   */
  meta?: { [key: string]: object; };
}

export function ListWorkflowsResponseFromJSON(json: any): ListWorkflowsResponse {
  return ListWorkflowsResponseFromJSONTyped(json, false);
}

export function ListWorkflowsResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListWorkflowsResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'data': ((json['data'] as Array<any>).map(ListWorkflowsItemFromJSON)),
    'pagination': !exists(json, 'pagination') ? undefined : PaginationFromJSON(json['pagination']),
    'meta': !exists(json, 'meta') ? undefined : json['meta'],
  };
}

export function ListWorkflowsResponseToJSON(value?: ListWorkflowsResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'data': ((value.data as Array<any>).map(ListWorkflowsItemToJSON)),
    'pagination': PaginationToJSON(value.pagination),
    'meta': value.meta,
  };
}

