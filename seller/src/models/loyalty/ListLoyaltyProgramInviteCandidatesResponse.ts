import { exists, mapValues } from '../../runtime.ts';
import {
  ListLoyaltyProgramInviteCandidatesItem,
  ListLoyaltyProgramInviteCandidatesItemFromJSON,
  ListLoyaltyProgramInviteCandidatesItemFromJSONTyped,
  ListLoyaltyProgramInviteCandidatesItemToJSON,
} from './ListLoyaltyProgramInviteCandidatesItem.ts';
import {
  Pagination,
  PaginationFromJSON,
  PaginationFromJSONTyped,
  PaginationToJSON,
} from '../common/Pagination.ts';

/**
 * The canonical collection envelope. The array is ALWAYS under `data`, never under the noun — so one accessor works for every list endpoint.
 */
export interface ListLoyaltyProgramInviteCandidatesResponse {
  /**
   * The rows.
   */
  data: Array<ListLoyaltyProgramInviteCandidatesItem>;
  pagination?: Pagination;
  /**
   * Endpoint-specific extras that are NOT pagination — e.g. `pendingCents`, `basis`. Omitted when empty.
   */
  meta?: { [key: string]: object; };
}

export function ListLoyaltyProgramInviteCandidatesResponseFromJSON(json: any): ListLoyaltyProgramInviteCandidatesResponse {
  return ListLoyaltyProgramInviteCandidatesResponseFromJSONTyped(json, false);
}

export function ListLoyaltyProgramInviteCandidatesResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListLoyaltyProgramInviteCandidatesResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'data': ((json['data'] as Array<any>).map(ListLoyaltyProgramInviteCandidatesItemFromJSON)),
    'pagination': !exists(json, 'pagination') ? undefined : PaginationFromJSON(json['pagination']),
    'meta': !exists(json, 'meta') ? undefined : json['meta'],
  };
}

export function ListLoyaltyProgramInviteCandidatesResponseToJSON(value?: ListLoyaltyProgramInviteCandidatesResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'data': ((value.data as Array<any>).map(ListLoyaltyProgramInviteCandidatesItemToJSON)),
    'pagination': PaginationToJSON(value.pagination),
    'meta': value.meta,
  };
}

