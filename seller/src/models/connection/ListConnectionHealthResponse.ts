import { exists, mapValues } from '../../runtime.ts';
import {
  ListConnectionHealthItem,
  ListConnectionHealthItemFromJSON,
  ListConnectionHealthItemFromJSONTyped,
  ListConnectionHealthItemToJSON,
} from './ListConnectionHealthItem.ts';
import {
  Pagination,
  PaginationFromJSON,
  PaginationFromJSONTyped,
  PaginationToJSON,
} from '../common/Pagination.ts';

/**
 * The canonical collection envelope. The array is ALWAYS under `data`, never under the noun — so one accessor works for every list endpoint.
 */
export interface ListConnectionHealthResponse {
  /**
   * The rows.
   */
  data: Array<ListConnectionHealthItem>;
  pagination?: Pagination;
  /**
   * Endpoint-specific extras that are NOT pagination — e.g. `pendingCents`, `basis`. Omitted when empty.
   */
  meta?: { [key: string]: object; };
}

export function ListConnectionHealthResponseFromJSON(json: any): ListConnectionHealthResponse {
  return ListConnectionHealthResponseFromJSONTyped(json, false);
}

export function ListConnectionHealthResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListConnectionHealthResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'data': ((json['data'] as Array<any>).map(ListConnectionHealthItemFromJSON)),
    'pagination': !exists(json, 'pagination') ? undefined : PaginationFromJSON(json['pagination']),
    'meta': !exists(json, 'meta') ? undefined : json['meta'],
  };
}

export function ListConnectionHealthResponseToJSON(value?: ListConnectionHealthResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'data': ((value.data as Array<any>).map(ListConnectionHealthItemToJSON)),
    'pagination': PaginationToJSON(value.pagination),
    'meta': value.meta,
  };
}

