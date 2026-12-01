import { exists, mapValues } from '../../runtime.ts';
import {
  ListTcgCreatorGamesItem,
  ListTcgCreatorGamesItemFromJSON,
  ListTcgCreatorGamesItemFromJSONTyped,
  ListTcgCreatorGamesItemToJSON,
} from './ListTcgCreatorGamesItem.ts';
import {
  Pagination,
  PaginationFromJSON,
  PaginationFromJSONTyped,
  PaginationToJSON,
} from '../common/Pagination.ts';

/**
 * The canonical collection envelope. The array is ALWAYS under `data`, never under the noun — so one accessor works for every list endpoint.
 */
export interface ListTcgCreatorGamesResponse {
  /**
   * The rows.
   */
  data: Array<ListTcgCreatorGamesItem>;
  pagination?: Pagination;
  /**
   * Endpoint-specific extras that are NOT pagination — e.g. `pendingCents`, `basis`. Omitted when empty.
   */
  meta?: { [key: string]: object; };
}

export function ListTcgCreatorGamesResponseFromJSON(json: any): ListTcgCreatorGamesResponse {
  return ListTcgCreatorGamesResponseFromJSONTyped(json, false);
}

export function ListTcgCreatorGamesResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListTcgCreatorGamesResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'data': ((json['data'] as Array<any>).map(ListTcgCreatorGamesItemFromJSON)),
    'pagination': !exists(json, 'pagination') ? undefined : PaginationFromJSON(json['pagination']),
    'meta': !exists(json, 'meta') ? undefined : json['meta'],
  };
}

export function ListTcgCreatorGamesResponseToJSON(value?: ListTcgCreatorGamesResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'data': ((value.data as Array<any>).map(ListTcgCreatorGamesItemToJSON)),
    'pagination': PaginationToJSON(value.pagination),
    'meta': value.meta,
  };
}

