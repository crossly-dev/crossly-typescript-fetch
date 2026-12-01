import { exists, mapValues } from '../../runtime.ts';
import {
  ListCbxDisbursementProgressItem,
  ListCbxDisbursementProgressItemFromJSON,
  ListCbxDisbursementProgressItemFromJSONTyped,
  ListCbxDisbursementProgressItemToJSON,
} from './ListCbxDisbursementProgressItem.ts';
import {
  Pagination,
  PaginationFromJSON,
  PaginationFromJSONTyped,
  PaginationToJSON,
} from '../common/Pagination.ts';

/**
 * The canonical collection envelope. The array is ALWAYS under `data`, never under the noun — so one accessor works for every list endpoint.
 */
export interface ListCbxDisbursementProgressResponse {
  /**
   * The rows.
   */
  data: Array<ListCbxDisbursementProgressItem>;
  pagination?: Pagination;
  /**
   * Endpoint-specific extras that are NOT pagination — e.g. `pendingCents`, `basis`. Omitted when empty.
   */
  meta?: { [key: string]: object; };
}

export function ListCbxDisbursementProgressResponseFromJSON(json: any): ListCbxDisbursementProgressResponse {
  return ListCbxDisbursementProgressResponseFromJSONTyped(json, false);
}

export function ListCbxDisbursementProgressResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListCbxDisbursementProgressResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'data': ((json['data'] as Array<any>).map(ListCbxDisbursementProgressItemFromJSON)),
    'pagination': !exists(json, 'pagination') ? undefined : PaginationFromJSON(json['pagination']),
    'meta': !exists(json, 'meta') ? undefined : json['meta'],
  };
}

export function ListCbxDisbursementProgressResponseToJSON(value?: ListCbxDisbursementProgressResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'data': ((value.data as Array<any>).map(ListCbxDisbursementProgressItemToJSON)),
    'pagination': PaginationToJSON(value.pagination),
    'meta': value.meta,
  };
}

