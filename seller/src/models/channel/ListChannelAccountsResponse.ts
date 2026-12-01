import { exists, mapValues } from '../../runtime.ts';
import {
  ListChannelAccountsItem,
  ListChannelAccountsItemFromJSON,
  ListChannelAccountsItemFromJSONTyped,
  ListChannelAccountsItemToJSON,
} from './ListChannelAccountsItem.ts';
import {
  Pagination,
  PaginationFromJSON,
  PaginationFromJSONTyped,
  PaginationToJSON,
} from '../common/Pagination.ts';

/**
 * The canonical collection envelope. The array is ALWAYS under `data`, never under the noun — so one accessor works for every list endpoint.
 */
export interface ListChannelAccountsResponse {
  /**
   * The rows.
   */
  data: Array<ListChannelAccountsItem>;
  pagination?: Pagination;
  /**
   * Endpoint-specific extras that are NOT pagination — e.g. `pendingCents`, `basis`. Omitted when empty.
   */
  meta?: { [key: string]: object; };
}

export function ListChannelAccountsResponseFromJSON(json: any): ListChannelAccountsResponse {
  return ListChannelAccountsResponseFromJSONTyped(json, false);
}

export function ListChannelAccountsResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListChannelAccountsResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'data': ((json['data'] as Array<any>).map(ListChannelAccountsItemFromJSON)),
    'pagination': !exists(json, 'pagination') ? undefined : PaginationFromJSON(json['pagination']),
    'meta': !exists(json, 'meta') ? undefined : json['meta'],
  };
}

export function ListChannelAccountsResponseToJSON(value?: ListChannelAccountsResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'data': ((value.data as Array<any>).map(ListChannelAccountsItemToJSON)),
    'pagination': PaginationToJSON(value.pagination),
    'meta': value.meta,
  };
}

