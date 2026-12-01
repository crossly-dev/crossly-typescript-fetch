import { exists, mapValues } from '../../runtime.ts';
import {
  ListStoreCreditItem,
  ListStoreCreditItemFromJSON,
  ListStoreCreditItemFromJSONTyped,
  ListStoreCreditItemToJSON,
} from './ListStoreCreditItem.ts';
import {
  Pagination,
  PaginationFromJSON,
  PaginationFromJSONTyped,
  PaginationToJSON,
} from '../common/Pagination.ts';

/**
 * The canonical collection envelope. The array is ALWAYS under `data`, never under the noun — so one accessor works for every list endpoint.
 */
export interface ListStoreCreditResponse {
  /**
   * The rows.
   */
  data: Array<ListStoreCreditItem>;
  pagination?: Pagination;
  /**
   * Endpoint-specific extras that are NOT pagination — e.g. `pendingCents`, `basis`. Omitted when empty.
   */
  meta?: { [key: string]: object; };
}

export function ListStoreCreditResponseFromJSON(json: any): ListStoreCreditResponse {
  return ListStoreCreditResponseFromJSONTyped(json, false);
}

export function ListStoreCreditResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListStoreCreditResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'data': ((json['data'] as Array<any>).map(ListStoreCreditItemFromJSON)),
    'pagination': !exists(json, 'pagination') ? undefined : PaginationFromJSON(json['pagination']),
    'meta': !exists(json, 'meta') ? undefined : json['meta'],
  };
}

export function ListStoreCreditResponseToJSON(value?: ListStoreCreditResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'data': ((value.data as Array<any>).map(ListStoreCreditItemToJSON)),
    'pagination': PaginationToJSON(value.pagination),
    'meta': value.meta,
  };
}

