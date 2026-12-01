import { exists, mapValues } from '../../runtime.ts';
import {
  ListWorkflowTemplatesItem,
  ListWorkflowTemplatesItemFromJSON,
  ListWorkflowTemplatesItemFromJSONTyped,
  ListWorkflowTemplatesItemToJSON,
} from './ListWorkflowTemplatesItem.ts';
import {
  Pagination,
  PaginationFromJSON,
  PaginationFromJSONTyped,
  PaginationToJSON,
} from '../common/Pagination.ts';

/**
 * The canonical collection envelope. The array is ALWAYS under `data`, never under the noun — so one accessor works for every list endpoint.
 */
export interface ListWorkflowTemplatesResponse {
  /**
   * The rows.
   */
  data: Array<ListWorkflowTemplatesItem>;
  pagination?: Pagination;
  /**
   * Endpoint-specific extras that are NOT pagination — e.g. `pendingCents`, `basis`. Omitted when empty.
   */
  meta?: { [key: string]: object; };
}

export function ListWorkflowTemplatesResponseFromJSON(json: any): ListWorkflowTemplatesResponse {
  return ListWorkflowTemplatesResponseFromJSONTyped(json, false);
}

export function ListWorkflowTemplatesResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListWorkflowTemplatesResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'data': ((json['data'] as Array<any>).map(ListWorkflowTemplatesItemFromJSON)),
    'pagination': !exists(json, 'pagination') ? undefined : PaginationFromJSON(json['pagination']),
    'meta': !exists(json, 'meta') ? undefined : json['meta'],
  };
}

export function ListWorkflowTemplatesResponseToJSON(value?: ListWorkflowTemplatesResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'data': ((value.data as Array<any>).map(ListWorkflowTemplatesItemToJSON)),
    'pagination': PaginationToJSON(value.pagination),
    'meta': value.meta,
  };
}

