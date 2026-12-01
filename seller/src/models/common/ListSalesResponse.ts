import { exists, mapValues } from '../../runtime.ts';
import {
  ListSalesItem,
  ListSalesItemFromJSON,
  ListSalesItemFromJSONTyped,
  ListSalesItemToJSON,
} from './ListSalesItem.ts';
import {
  Pagination,
  PaginationFromJSON,
  PaginationFromJSONTyped,
  PaginationToJSON,
} from './Pagination.ts';

/**
 * The canonical collection envelope. The array is ALWAYS under `data`, never under the noun — so one accessor works for every list endpoint.
 */
export interface ListSalesResponse {
  /**
   * The rows.
   */
  data: Array<ListSalesItem>;
  pagination?: Pagination;
  /**
   * Endpoint-specific extras that are NOT pagination — e.g. `pendingCents`, `basis`. Omitted when empty.
   */
  meta?: { [key: string]: object; };
}

export function ListSalesResponseFromJSON(json: any): ListSalesResponse {
  return ListSalesResponseFromJSONTyped(json, false);
}

export function ListSalesResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListSalesResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'data': ((json['data'] as Array<any>).map(ListSalesItemFromJSON)),
    'pagination': !exists(json, 'pagination') ? undefined : PaginationFromJSON(json['pagination']),
    'meta': !exists(json, 'meta') ? undefined : json['meta'],
  };
}

export function ListSalesResponseToJSON(value?: ListSalesResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'data': ((value.data as Array<any>).map(ListSalesItemToJSON)),
    'pagination': PaginationToJSON(value.pagination),
    'meta': value.meta,
  };
}

