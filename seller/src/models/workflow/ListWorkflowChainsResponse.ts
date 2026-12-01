import { exists, mapValues } from '../../runtime.ts';
import {
  ListWorkflowChainsItem,
  ListWorkflowChainsItemFromJSON,
  ListWorkflowChainsItemFromJSONTyped,
  ListWorkflowChainsItemToJSON,
} from './ListWorkflowChainsItem.ts';
import {
  Pagination,
  PaginationFromJSON,
  PaginationFromJSONTyped,
  PaginationToJSON,
} from '../common/Pagination.ts';

/**
 * The canonical collection envelope. The array is ALWAYS under `data`, never under the noun — so one accessor works for every list endpoint.
 */
export interface ListWorkflowChainsResponse {
  /**
   * The rows.
   */
  data: Array<ListWorkflowChainsItem>;
  pagination?: Pagination;
  /**
   * Endpoint-specific extras that are NOT pagination — e.g. `pendingCents`, `basis`. Omitted when empty.
   */
  meta?: { [key: string]: object; };
}

export function ListWorkflowChainsResponseFromJSON(json: any): ListWorkflowChainsResponse {
  return ListWorkflowChainsResponseFromJSONTyped(json, false);
}

export function ListWorkflowChainsResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListWorkflowChainsResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'data': ((json['data'] as Array<any>).map(ListWorkflowChainsItemFromJSON)),
    'pagination': !exists(json, 'pagination') ? undefined : PaginationFromJSON(json['pagination']),
    'meta': !exists(json, 'meta') ? undefined : json['meta'],
  };
}

export function ListWorkflowChainsResponseToJSON(value?: ListWorkflowChainsResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'data': ((value.data as Array<any>).map(ListWorkflowChainsItemToJSON)),
    'pagination': PaginationToJSON(value.pagination),
    'meta': value.meta,
  };
}

