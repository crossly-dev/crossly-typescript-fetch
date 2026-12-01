import { exists, mapValues } from '../../runtime.ts';
import {
  ListPrintMailJobsItem,
  ListPrintMailJobsItemFromJSON,
  ListPrintMailJobsItemFromJSONTyped,
  ListPrintMailJobsItemToJSON,
} from './ListPrintMailJobsItem.ts';
import {
  Pagination,
  PaginationFromJSON,
  PaginationFromJSONTyped,
  PaginationToJSON,
} from '../common/Pagination.ts';

/**
 * The canonical collection envelope. The array is ALWAYS under `data`, never under the noun — so one accessor works for every list endpoint.
 */
export interface ListPrintMailJobsResponse {
  /**
   * The rows.
   */
  data: Array<ListPrintMailJobsItem>;
  pagination?: Pagination;
  /**
   * Endpoint-specific extras that are NOT pagination — e.g. `pendingCents`, `basis`. Omitted when empty.
   */
  meta?: { [key: string]: object; };
}

export function ListPrintMailJobsResponseFromJSON(json: any): ListPrintMailJobsResponse {
  return ListPrintMailJobsResponseFromJSONTyped(json, false);
}

export function ListPrintMailJobsResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListPrintMailJobsResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'data': ((json['data'] as Array<any>).map(ListPrintMailJobsItemFromJSON)),
    'pagination': !exists(json, 'pagination') ? undefined : PaginationFromJSON(json['pagination']),
    'meta': !exists(json, 'meta') ? undefined : json['meta'],
  };
}

export function ListPrintMailJobsResponseToJSON(value?: ListPrintMailJobsResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'data': ((value.data as Array<any>).map(ListPrintMailJobsItemToJSON)),
    'pagination': PaginationToJSON(value.pagination),
    'meta': value.meta,
  };
}

