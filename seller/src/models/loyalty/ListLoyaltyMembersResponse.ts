import { exists, mapValues } from '../../runtime.ts';
import {
  ListLoyaltyMembersItem,
  ListLoyaltyMembersItemFromJSON,
  ListLoyaltyMembersItemFromJSONTyped,
  ListLoyaltyMembersItemToJSON,
} from './ListLoyaltyMembersItem.ts';
import {
  Pagination,
  PaginationFromJSON,
  PaginationFromJSONTyped,
  PaginationToJSON,
} from '../common/Pagination.ts';

/**
 * The canonical collection envelope. The array is ALWAYS under `data`, never under the noun — so one accessor works for every list endpoint.
 */
export interface ListLoyaltyMembersResponse {
  /**
   * The rows.
   */
  data: Array<ListLoyaltyMembersItem>;
  pagination?: Pagination;
  /**
   * Endpoint-specific extras that are NOT pagination — e.g. `pendingCents`, `basis`. Omitted when empty.
   */
  meta?: { [key: string]: object; };
}

export function ListLoyaltyMembersResponseFromJSON(json: any): ListLoyaltyMembersResponse {
  return ListLoyaltyMembersResponseFromJSONTyped(json, false);
}

export function ListLoyaltyMembersResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListLoyaltyMembersResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'data': ((json['data'] as Array<any>).map(ListLoyaltyMembersItemFromJSON)),
    'pagination': !exists(json, 'pagination') ? undefined : PaginationFromJSON(json['pagination']),
    'meta': !exists(json, 'meta') ? undefined : json['meta'],
  };
}

export function ListLoyaltyMembersResponseToJSON(value?: ListLoyaltyMembersResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'data': ((value.data as Array<any>).map(ListLoyaltyMembersItemToJSON)),
    'pagination': PaginationToJSON(value.pagination),
    'meta': value.meta,
  };
}

