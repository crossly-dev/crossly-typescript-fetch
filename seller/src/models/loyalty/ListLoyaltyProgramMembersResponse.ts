import { exists, mapValues } from '../../runtime.ts';
import {
  ListLoyaltyProgramMembersItem,
  ListLoyaltyProgramMembersItemFromJSON,
  ListLoyaltyProgramMembersItemFromJSONTyped,
  ListLoyaltyProgramMembersItemToJSON,
} from './ListLoyaltyProgramMembersItem.ts';
import {
  Pagination,
  PaginationFromJSON,
  PaginationFromJSONTyped,
  PaginationToJSON,
} from '../common/Pagination.ts';

/**
 * The canonical collection envelope. The array is ALWAYS under `data`, never under the noun — so one accessor works for every list endpoint.
 */
export interface ListLoyaltyProgramMembersResponse {
  /**
   * The rows.
   */
  data: Array<ListLoyaltyProgramMembersItem>;
  pagination?: Pagination;
  /**
   * Endpoint-specific extras that are NOT pagination — e.g. `pendingCents`, `basis`. Omitted when empty.
   */
  meta?: { [key: string]: object; };
}

export function ListLoyaltyProgramMembersResponseFromJSON(json: any): ListLoyaltyProgramMembersResponse {
  return ListLoyaltyProgramMembersResponseFromJSONTyped(json, false);
}

export function ListLoyaltyProgramMembersResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListLoyaltyProgramMembersResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'data': ((json['data'] as Array<any>).map(ListLoyaltyProgramMembersItemFromJSON)),
    'pagination': !exists(json, 'pagination') ? undefined : PaginationFromJSON(json['pagination']),
    'meta': !exists(json, 'meta') ? undefined : json['meta'],
  };
}

export function ListLoyaltyProgramMembersResponseToJSON(value?: ListLoyaltyProgramMembersResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'data': ((value.data as Array<any>).map(ListLoyaltyProgramMembersItemToJSON)),
    'pagination': PaginationToJSON(value.pagination),
    'meta': value.meta,
  };
}

