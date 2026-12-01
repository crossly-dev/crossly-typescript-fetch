import { exists, mapValues } from '../../runtime.ts';
import {
  GetWorkflowRunNodeItem,
  GetWorkflowRunNodeItemFromJSON,
  GetWorkflowRunNodeItemFromJSONTyped,
  GetWorkflowRunNodeItemToJSON,
} from './GetWorkflowRunNodeItem.ts';
import {
  Pagination,
  PaginationFromJSON,
  PaginationFromJSONTyped,
  PaginationToJSON,
} from '../common/Pagination.ts';

/**
 * The canonical collection envelope. The array is ALWAYS under `data`, never under the noun — so one accessor works for every list endpoint.
 */
export interface GetWorkflowRunNodeResponse {
  /**
   * The rows.
   */
  data: Array<GetWorkflowRunNodeItem>;
  pagination?: Pagination;
  /**
   * Endpoint-specific extras that are NOT pagination — e.g. `pendingCents`, `basis`. Omitted when empty.
   */
  meta?: { [key: string]: object; };
}

export function GetWorkflowRunNodeResponseFromJSON(json: any): GetWorkflowRunNodeResponse {
  return GetWorkflowRunNodeResponseFromJSONTyped(json, false);
}

export function GetWorkflowRunNodeResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetWorkflowRunNodeResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'data': ((json['data'] as Array<any>).map(GetWorkflowRunNodeItemFromJSON)),
    'pagination': !exists(json, 'pagination') ? undefined : PaginationFromJSON(json['pagination']),
    'meta': !exists(json, 'meta') ? undefined : json['meta'],
  };
}

export function GetWorkflowRunNodeResponseToJSON(value?: GetWorkflowRunNodeResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'data': ((value.data as Array<any>).map(GetWorkflowRunNodeItemToJSON)),
    'pagination': PaginationToJSON(value.pagination),
    'meta': value.meta,
  };
}

