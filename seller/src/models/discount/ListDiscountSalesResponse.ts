import { exists, mapValues } from '../../runtime.ts';
import {
  ListDiscountSalesItem,
  ListDiscountSalesItemFromJSON,
  ListDiscountSalesItemFromJSONTyped,
  ListDiscountSalesItemToJSON,
} from './ListDiscountSalesItem.ts';
import {
  Pagination,
  PaginationFromJSON,
  PaginationFromJSONTyped,
  PaginationToJSON,
} from '../common/Pagination.ts';

/**
 * The canonical collection envelope. The array is ALWAYS under `data`, never under the noun — so one accessor works for every list endpoint.
 */
export interface ListDiscountSalesResponse {
  /**
   * The rows.
   */
  data: Array<ListDiscountSalesItem>;
  pagination?: Pagination;
  /**
   * Endpoint-specific extras that are NOT pagination — e.g. `pendingCents`, `basis`. Omitted when empty.
   */
  meta?: { [key: string]: object; };
}

export function ListDiscountSalesResponseFromJSON(json: any): ListDiscountSalesResponse {
  return ListDiscountSalesResponseFromJSONTyped(json, false);
}

export function ListDiscountSalesResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListDiscountSalesResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'data': ((json['data'] as Array<any>).map(ListDiscountSalesItemFromJSON)),
    'pagination': !exists(json, 'pagination') ? undefined : PaginationFromJSON(json['pagination']),
    'meta': !exists(json, 'meta') ? undefined : json['meta'],
  };
}

export function ListDiscountSalesResponseToJSON(value?: ListDiscountSalesResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'data': ((value.data as Array<any>).map(ListDiscountSalesItemToJSON)),
    'pagination': PaginationToJSON(value.pagination),
    'meta': value.meta,
  };
}

