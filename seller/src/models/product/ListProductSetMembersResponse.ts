import { exists, mapValues } from '../../runtime.ts';
import {
  ListProductSetMembersItem,
  ListProductSetMembersItemFromJSON,
  ListProductSetMembersItemFromJSONTyped,
  ListProductSetMembersItemToJSON,
} from './ListProductSetMembersItem.ts';
import {
  Pagination,
  PaginationFromJSON,
  PaginationFromJSONTyped,
  PaginationToJSON,
} from '../common/Pagination.ts';

/**
 * The canonical collection envelope. The array is ALWAYS under `data`, never under the noun — so one accessor works for every list endpoint.
 */
export interface ListProductSetMembersResponse {
  /**
   * The rows.
   */
  data: Array<ListProductSetMembersItem>;
  pagination?: Pagination;
  /**
   * Endpoint-specific extras that are NOT pagination — e.g. `pendingCents`, `basis`. Omitted when empty.
   */
  meta?: { [key: string]: object; };
}

export function ListProductSetMembersResponseFromJSON(json: any): ListProductSetMembersResponse {
  return ListProductSetMembersResponseFromJSONTyped(json, false);
}

export function ListProductSetMembersResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListProductSetMembersResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'data': ((json['data'] as Array<any>).map(ListProductSetMembersItemFromJSON)),
    'pagination': !exists(json, 'pagination') ? undefined : PaginationFromJSON(json['pagination']),
    'meta': !exists(json, 'meta') ? undefined : json['meta'],
  };
}

export function ListProductSetMembersResponseToJSON(value?: ListProductSetMembersResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'data': ((value.data as Array<any>).map(ListProductSetMembersItemToJSON)),
    'pagination': PaginationToJSON(value.pagination),
    'meta': value.meta,
  };
}

