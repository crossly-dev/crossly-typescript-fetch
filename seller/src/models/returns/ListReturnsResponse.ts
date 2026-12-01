import { exists, mapValues } from '../../runtime.ts';
import {
  ListReturnsItem,
  ListReturnsItemFromJSON,
  ListReturnsItemFromJSONTyped,
  ListReturnsItemToJSON,
} from './ListReturnsItem.ts';
import {
  Pagination,
  PaginationFromJSON,
  PaginationFromJSONTyped,
  PaginationToJSON,
} from '../common/Pagination.ts';

/**
 * The canonical collection envelope. The array is ALWAYS under `data`, never under the noun — so one accessor works for every list endpoint.
 */
export interface ListReturnsResponse {
  /**
   * The rows.
   */
  data: Array<ListReturnsItem>;
  pagination?: Pagination;
  /**
   * Endpoint-specific extras that are NOT pagination — e.g. `pendingCents`, `basis`. Omitted when empty.
   */
  meta?: { [key: string]: object; };
}

export function ListReturnsResponseFromJSON(json: any): ListReturnsResponse {
  return ListReturnsResponseFromJSONTyped(json, false);
}

export function ListReturnsResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListReturnsResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'data': ((json['data'] as Array<any>).map(ListReturnsItemFromJSON)),
    'pagination': !exists(json, 'pagination') ? undefined : PaginationFromJSON(json['pagination']),
    'meta': !exists(json, 'meta') ? undefined : json['meta'],
  };
}

export function ListReturnsResponseToJSON(value?: ListReturnsResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'data': ((value.data as Array<any>).map(ListReturnsItemToJSON)),
    'pagination': PaginationToJSON(value.pagination),
    'meta': value.meta,
  };
}

