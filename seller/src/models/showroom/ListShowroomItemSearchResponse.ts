import { exists, mapValues } from '../../runtime.ts';
import {
  ListShowroomItemSearchItem,
  ListShowroomItemSearchItemFromJSON,
  ListShowroomItemSearchItemFromJSONTyped,
  ListShowroomItemSearchItemToJSON,
} from './ListShowroomItemSearchItem.ts';
import {
  Pagination,
  PaginationFromJSON,
  PaginationFromJSONTyped,
  PaginationToJSON,
} from '../common/Pagination.ts';

/**
 * The canonical collection envelope. The array is ALWAYS under `data`, never under the noun — so one accessor works for every list endpoint.
 */
export interface ListShowroomItemSearchResponse {
  /**
   * The rows.
   */
  data: Array<ListShowroomItemSearchItem>;
  pagination?: Pagination;
  /**
   * Endpoint-specific extras that are NOT pagination — e.g. `pendingCents`, `basis`. Omitted when empty.
   */
  meta?: { [key: string]: object; };
}

export function ListShowroomItemSearchResponseFromJSON(json: any): ListShowroomItemSearchResponse {
  return ListShowroomItemSearchResponseFromJSONTyped(json, false);
}

export function ListShowroomItemSearchResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListShowroomItemSearchResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'data': ((json['data'] as Array<any>).map(ListShowroomItemSearchItemFromJSON)),
    'pagination': !exists(json, 'pagination') ? undefined : PaginationFromJSON(json['pagination']),
    'meta': !exists(json, 'meta') ? undefined : json['meta'],
  };
}

export function ListShowroomItemSearchResponseToJSON(value?: ListShowroomItemSearchResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'data': ((value.data as Array<any>).map(ListShowroomItemSearchItemToJSON)),
    'pagination': PaginationToJSON(value.pagination),
    'meta': value.meta,
  };
}

