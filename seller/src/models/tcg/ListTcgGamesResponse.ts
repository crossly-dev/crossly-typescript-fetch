import { exists, mapValues } from '../../runtime.ts';
import {
  ListTcgGamesItem,
  ListTcgGamesItemFromJSON,
  ListTcgGamesItemFromJSONTyped,
  ListTcgGamesItemToJSON,
} from './ListTcgGamesItem.ts';
import {
  Pagination,
  PaginationFromJSON,
  PaginationFromJSONTyped,
  PaginationToJSON,
} from '../common/Pagination.ts';

/**
 * The canonical collection envelope. The array is ALWAYS under `data`, never under the noun — so one accessor works for every list endpoint.
 */
export interface ListTcgGamesResponse {
  /**
   * The rows.
   */
  data: Array<ListTcgGamesItem>;
  pagination?: Pagination;
  /**
   * Endpoint-specific extras that are NOT pagination — e.g. `pendingCents`, `basis`. Omitted when empty.
   */
  meta?: { [key: string]: object; };
}

export function ListTcgGamesResponseFromJSON(json: any): ListTcgGamesResponse {
  return ListTcgGamesResponseFromJSONTyped(json, false);
}

export function ListTcgGamesResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListTcgGamesResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'data': ((json['data'] as Array<any>).map(ListTcgGamesItemFromJSON)),
    'pagination': !exists(json, 'pagination') ? undefined : PaginationFromJSON(json['pagination']),
    'meta': !exists(json, 'meta') ? undefined : json['meta'],
  };
}

export function ListTcgGamesResponseToJSON(value?: ListTcgGamesResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'data': ((value.data as Array<any>).map(ListTcgGamesItemToJSON)),
    'pagination': PaginationToJSON(value.pagination),
    'meta': value.meta,
  };
}

