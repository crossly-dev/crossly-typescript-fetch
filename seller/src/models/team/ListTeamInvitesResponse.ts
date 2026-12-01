import { exists, mapValues } from '../../runtime.ts';
import {
  ListTeamInvitesItem,
  ListTeamInvitesItemFromJSON,
  ListTeamInvitesItemFromJSONTyped,
  ListTeamInvitesItemToJSON,
} from './ListTeamInvitesItem.ts';
import {
  Pagination,
  PaginationFromJSON,
  PaginationFromJSONTyped,
  PaginationToJSON,
} from '../common/Pagination.ts';

/**
 * The canonical collection envelope. The array is ALWAYS under `data`, never under the noun — so one accessor works for every list endpoint.
 */
export interface ListTeamInvitesResponse {
  /**
   * The rows.
   */
  data: Array<ListTeamInvitesItem>;
  pagination?: Pagination;
  /**
   * Endpoint-specific extras that are NOT pagination — e.g. `pendingCents`, `basis`. Omitted when empty.
   */
  meta?: { [key: string]: object; };
}

export function ListTeamInvitesResponseFromJSON(json: any): ListTeamInvitesResponse {
  return ListTeamInvitesResponseFromJSONTyped(json, false);
}

export function ListTeamInvitesResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListTeamInvitesResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'data': ((json['data'] as Array<any>).map(ListTeamInvitesItemFromJSON)),
    'pagination': !exists(json, 'pagination') ? undefined : PaginationFromJSON(json['pagination']),
    'meta': !exists(json, 'meta') ? undefined : json['meta'],
  };
}

export function ListTeamInvitesResponseToJSON(value?: ListTeamInvitesResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'data': ((value.data as Array<any>).map(ListTeamInvitesItemToJSON)),
    'pagination': PaginationToJSON(value.pagination),
    'meta': value.meta,
  };
}

