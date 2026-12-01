import { exists, mapValues } from '../../runtime.ts';
import {
  ListWorkflowVersionsItem,
  ListWorkflowVersionsItemFromJSON,
  ListWorkflowVersionsItemFromJSONTyped,
  ListWorkflowVersionsItemToJSON,
} from './ListWorkflowVersionsItem.ts';
import {
  Pagination,
  PaginationFromJSON,
  PaginationFromJSONTyped,
  PaginationToJSON,
} from '../common/Pagination.ts';

/**
 * The canonical collection envelope. The array is ALWAYS under `data`, never under the noun — so one accessor works for every list endpoint.
 */
export interface ListWorkflowVersionsResponse {
  /**
   * The rows.
   */
  data: Array<ListWorkflowVersionsItem>;
  pagination?: Pagination;
  /**
   * Endpoint-specific extras that are NOT pagination — e.g. `pendingCents`, `basis`. Omitted when empty.
   */
  meta?: { [key: string]: object; };
}

export function ListWorkflowVersionsResponseFromJSON(json: any): ListWorkflowVersionsResponse {
  return ListWorkflowVersionsResponseFromJSONTyped(json, false);
}

export function ListWorkflowVersionsResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListWorkflowVersionsResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'data': ((json['data'] as Array<any>).map(ListWorkflowVersionsItemFromJSON)),
    'pagination': !exists(json, 'pagination') ? undefined : PaginationFromJSON(json['pagination']),
    'meta': !exists(json, 'meta') ? undefined : json['meta'],
  };
}

export function ListWorkflowVersionsResponseToJSON(value?: ListWorkflowVersionsResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'data': ((value.data as Array<any>).map(ListWorkflowVersionsItemToJSON)),
    'pagination': PaginationToJSON(value.pagination),
    'meta': value.meta,
  };
}

