import { exists, mapValues } from '../../runtime.ts';
import {
  ListTcgNftsItem,
  ListTcgNftsItemFromJSON,
  ListTcgNftsItemFromJSONTyped,
  ListTcgNftsItemToJSON,
} from './ListTcgNftsItem.ts';
import {
  Pagination,
  PaginationFromJSON,
  PaginationFromJSONTyped,
  PaginationToJSON,
} from '../common/Pagination.ts';

/**
 * The canonical collection envelope. The array is ALWAYS under `data`, never under the noun — so one accessor works for every list endpoint.
 */
export interface ListTcgNftsResponse {
  /**
   * The rows.
   */
  data: Array<ListTcgNftsItem>;
  pagination?: Pagination;
  /**
   * Endpoint-specific extras that are NOT pagination — e.g. `pendingCents`, `basis`. Omitted when empty.
   */
  meta?: { [key: string]: object; };
}

export function ListTcgNftsResponseFromJSON(json: any): ListTcgNftsResponse {
  return ListTcgNftsResponseFromJSONTyped(json, false);
}

export function ListTcgNftsResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListTcgNftsResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'data': ((json['data'] as Array<any>).map(ListTcgNftsItemFromJSON)),
    'pagination': !exists(json, 'pagination') ? undefined : PaginationFromJSON(json['pagination']),
    'meta': !exists(json, 'meta') ? undefined : json['meta'],
  };
}

export function ListTcgNftsResponseToJSON(value?: ListTcgNftsResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'data': ((value.data as Array<any>).map(ListTcgNftsItemToJSON)),
    'pagination': PaginationToJSON(value.pagination),
    'meta': value.meta,
  };
}

