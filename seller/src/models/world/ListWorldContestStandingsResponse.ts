import { exists, mapValues } from '../../runtime.ts';
import {
  ListWorldContestStandingsItem,
  ListWorldContestStandingsItemFromJSON,
  ListWorldContestStandingsItemFromJSONTyped,
  ListWorldContestStandingsItemToJSON,
} from './ListWorldContestStandingsItem.ts';
import {
  Pagination,
  PaginationFromJSON,
  PaginationFromJSONTyped,
  PaginationToJSON,
} from '../common/Pagination.ts';

/**
 * The canonical collection envelope. The array is ALWAYS under `data`, never under the noun — so one accessor works for every list endpoint.
 */
export interface ListWorldContestStandingsResponse {
  /**
   * The rows.
   */
  data: Array<ListWorldContestStandingsItem>;
  pagination?: Pagination;
  /**
   * Endpoint-specific extras that are NOT pagination — e.g. `pendingCents`, `basis`. Omitted when empty.
   */
  meta?: { [key: string]: object; };
}

export function ListWorldContestStandingsResponseFromJSON(json: any): ListWorldContestStandingsResponse {
  return ListWorldContestStandingsResponseFromJSONTyped(json, false);
}

export function ListWorldContestStandingsResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListWorldContestStandingsResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'data': ((json['data'] as Array<any>).map(ListWorldContestStandingsItemFromJSON)),
    'pagination': !exists(json, 'pagination') ? undefined : PaginationFromJSON(json['pagination']),
    'meta': !exists(json, 'meta') ? undefined : json['meta'],
  };
}

export function ListWorldContestStandingsResponseToJSON(value?: ListWorldContestStandingsResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'data': ((value.data as Array<any>).map(ListWorldContestStandingsItemToJSON)),
    'pagination': PaginationToJSON(value.pagination),
    'meta': value.meta,
  };
}

