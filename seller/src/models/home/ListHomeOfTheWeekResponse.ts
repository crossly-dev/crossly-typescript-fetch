import { exists, mapValues } from '../../runtime.ts';
import {
  ListHomeOfTheWeekItem,
  ListHomeOfTheWeekItemFromJSON,
  ListHomeOfTheWeekItemFromJSONTyped,
  ListHomeOfTheWeekItemToJSON,
} from './ListHomeOfTheWeekItem.ts';
import {
  Pagination,
  PaginationFromJSON,
  PaginationFromJSONTyped,
  PaginationToJSON,
} from '../common/Pagination.ts';

/**
 * The canonical collection envelope. The array is ALWAYS under `data`, never under the noun — so one accessor works for every list endpoint.
 */
export interface ListHomeOfTheWeekResponse {
  /**
   * The rows.
   */
  data: Array<ListHomeOfTheWeekItem>;
  pagination?: Pagination;
  /**
   * Endpoint-specific extras that are NOT pagination — e.g. `pendingCents`, `basis`. Omitted when empty.
   */
  meta?: { [key: string]: object; };
}

export function ListHomeOfTheWeekResponseFromJSON(json: any): ListHomeOfTheWeekResponse {
  return ListHomeOfTheWeekResponseFromJSONTyped(json, false);
}

export function ListHomeOfTheWeekResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListHomeOfTheWeekResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'data': ((json['data'] as Array<any>).map(ListHomeOfTheWeekItemFromJSON)),
    'pagination': !exists(json, 'pagination') ? undefined : PaginationFromJSON(json['pagination']),
    'meta': !exists(json, 'meta') ? undefined : json['meta'],
  };
}

export function ListHomeOfTheWeekResponseToJSON(value?: ListHomeOfTheWeekResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'data': ((value.data as Array<any>).map(ListHomeOfTheWeekItemToJSON)),
    'pagination': PaginationToJSON(value.pagination),
    'meta': value.meta,
  };
}

