import { exists, mapValues } from '../../runtime.ts';
import {
  ListTeamRolesItem,
  ListTeamRolesItemFromJSON,
  ListTeamRolesItemFromJSONTyped,
  ListTeamRolesItemToJSON,
} from './ListTeamRolesItem.ts';
import {
  Pagination,
  PaginationFromJSON,
  PaginationFromJSONTyped,
  PaginationToJSON,
} from '../common/Pagination.ts';

/**
 * The canonical collection envelope. The array is ALWAYS under `data`, never under the noun — so one accessor works for every list endpoint.
 */
export interface ListTeamRolesResponse {
  /**
   * The rows.
   */
  data: Array<ListTeamRolesItem>;
  pagination?: Pagination;
  /**
   * Endpoint-specific extras that are NOT pagination — e.g. `pendingCents`, `basis`. Omitted when empty.
   */
  meta?: { [key: string]: object; };
}

export function ListTeamRolesResponseFromJSON(json: any): ListTeamRolesResponse {
  return ListTeamRolesResponseFromJSONTyped(json, false);
}

export function ListTeamRolesResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListTeamRolesResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'data': ((json['data'] as Array<any>).map(ListTeamRolesItemFromJSON)),
    'pagination': !exists(json, 'pagination') ? undefined : PaginationFromJSON(json['pagination']),
    'meta': !exists(json, 'meta') ? undefined : json['meta'],
  };
}

export function ListTeamRolesResponseToJSON(value?: ListTeamRolesResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'data': ((value.data as Array<any>).map(ListTeamRolesItemToJSON)),
    'pagination': PaginationToJSON(value.pagination),
    'meta': value.meta,
  };
}

