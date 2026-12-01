import { exists, mapValues } from '../../runtime.ts';
import {
  ListTeamStoresItem,
  ListTeamStoresItemFromJSON,
  ListTeamStoresItemFromJSONTyped,
  ListTeamStoresItemToJSON,
} from './ListTeamStoresItem.ts';
import {
  Pagination,
  PaginationFromJSON,
  PaginationFromJSONTyped,
  PaginationToJSON,
} from '../common/Pagination.ts';

/**
 * The canonical collection envelope. The array is ALWAYS under `data`, never under the noun — so one accessor works for every list endpoint.
 */
export interface ListTeamStoresResponse {
  /**
   * The rows.
   */
  data: Array<ListTeamStoresItem>;
  pagination?: Pagination;
  /**
   * Endpoint-specific extras that are NOT pagination — e.g. `pendingCents`, `basis`. Omitted when empty.
   */
  meta?: { [key: string]: object; };
}

export function ListTeamStoresResponseFromJSON(json: any): ListTeamStoresResponse {
  return ListTeamStoresResponseFromJSONTyped(json, false);
}

export function ListTeamStoresResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListTeamStoresResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'data': ((json['data'] as Array<any>).map(ListTeamStoresItemFromJSON)),
    'pagination': !exists(json, 'pagination') ? undefined : PaginationFromJSON(json['pagination']),
    'meta': !exists(json, 'meta') ? undefined : json['meta'],
  };
}

export function ListTeamStoresResponseToJSON(value?: ListTeamStoresResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'data': ((value.data as Array<any>).map(ListTeamStoresItemToJSON)),
    'pagination': PaginationToJSON(value.pagination),
    'meta': value.meta,
  };
}

