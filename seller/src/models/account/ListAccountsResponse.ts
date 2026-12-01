import { exists, mapValues } from '../../runtime.ts';
import {
  ListAccountsItem,
  ListAccountsItemFromJSON,
  ListAccountsItemFromJSONTyped,
  ListAccountsItemToJSON,
} from './ListAccountsItem.ts';
import {
  Pagination,
  PaginationFromJSON,
  PaginationFromJSONTyped,
  PaginationToJSON,
} from '../common/Pagination.ts';

/**
 * The canonical collection envelope. The array is ALWAYS under `data`, never under the noun — so one accessor works for every list endpoint.
 */
export interface ListAccountsResponse {
  /**
   * The rows.
   */
  data: Array<ListAccountsItem>;
  pagination?: Pagination;
  /**
   * Endpoint-specific extras that are NOT pagination — e.g. `pendingCents`, `basis`. Omitted when empty.
   */
  meta?: { [key: string]: object; };
}

export function ListAccountsResponseFromJSON(json: any): ListAccountsResponse {
  return ListAccountsResponseFromJSONTyped(json, false);
}

export function ListAccountsResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListAccountsResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'data': ((json['data'] as Array<any>).map(ListAccountsItemFromJSON)),
    'pagination': !exists(json, 'pagination') ? undefined : PaginationFromJSON(json['pagination']),
    'meta': !exists(json, 'meta') ? undefined : json['meta'],
  };
}

export function ListAccountsResponseToJSON(value?: ListAccountsResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'data': ((value.data as Array<any>).map(ListAccountsItemToJSON)),
    'pagination': PaginationToJSON(value.pagination),
    'meta': value.meta,
  };
}

