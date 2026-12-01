import { exists, mapValues } from '../../runtime.ts';
import {
  ListLoyaltyProgramMemberPointsItem,
  ListLoyaltyProgramMemberPointsItemFromJSON,
  ListLoyaltyProgramMemberPointsItemFromJSONTyped,
  ListLoyaltyProgramMemberPointsItemToJSON,
} from './ListLoyaltyProgramMemberPointsItem.ts';
import {
  Pagination,
  PaginationFromJSON,
  PaginationFromJSONTyped,
  PaginationToJSON,
} from '../common/Pagination.ts';

/**
 * The canonical collection envelope. The array is ALWAYS under `data`, never under the noun — so one accessor works for every list endpoint.
 */
export interface ListLoyaltyProgramMemberPointsResponse {
  /**
   * The rows.
   */
  data: Array<ListLoyaltyProgramMemberPointsItem>;
  pagination?: Pagination;
  /**
   * Endpoint-specific extras that are NOT pagination — e.g. `pendingCents`, `basis`. Omitted when empty.
   */
  meta?: { [key: string]: object; };
}

export function ListLoyaltyProgramMemberPointsResponseFromJSON(json: any): ListLoyaltyProgramMemberPointsResponse {
  return ListLoyaltyProgramMemberPointsResponseFromJSONTyped(json, false);
}

export function ListLoyaltyProgramMemberPointsResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListLoyaltyProgramMemberPointsResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'data': ((json['data'] as Array<any>).map(ListLoyaltyProgramMemberPointsItemFromJSON)),
    'pagination': !exists(json, 'pagination') ? undefined : PaginationFromJSON(json['pagination']),
    'meta': !exists(json, 'meta') ? undefined : json['meta'],
  };
}

export function ListLoyaltyProgramMemberPointsResponseToJSON(value?: ListLoyaltyProgramMemberPointsResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'data': ((value.data as Array<any>).map(ListLoyaltyProgramMemberPointsItemToJSON)),
    'pagination': PaginationToJSON(value.pagination),
    'meta': value.meta,
  };
}

