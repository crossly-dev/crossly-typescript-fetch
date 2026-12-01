import { exists, mapValues } from '../../runtime.ts';
import {
  ListOrderScanFormsItem,
  ListOrderScanFormsItemFromJSON,
  ListOrderScanFormsItemFromJSONTyped,
  ListOrderScanFormsItemToJSON,
} from './ListOrderScanFormsItem.ts';
import {
  Pagination,
  PaginationFromJSON,
  PaginationFromJSONTyped,
  PaginationToJSON,
} from '../common/Pagination.ts';

/**
 * The canonical collection envelope. The array is ALWAYS under `data`, never under the noun — so one accessor works for every list endpoint.
 */
export interface ListOrderScanFormsResponse {
  /**
   * The rows.
   */
  data: Array<ListOrderScanFormsItem>;
  pagination?: Pagination;
  /**
   * Endpoint-specific extras that are NOT pagination — e.g. `pendingCents`, `basis`. Omitted when empty.
   */
  meta?: { [key: string]: object; };
}

export function ListOrderScanFormsResponseFromJSON(json: any): ListOrderScanFormsResponse {
  return ListOrderScanFormsResponseFromJSONTyped(json, false);
}

export function ListOrderScanFormsResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListOrderScanFormsResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'data': ((json['data'] as Array<any>).map(ListOrderScanFormsItemFromJSON)),
    'pagination': !exists(json, 'pagination') ? undefined : PaginationFromJSON(json['pagination']),
    'meta': !exists(json, 'meta') ? undefined : json['meta'],
  };
}

export function ListOrderScanFormsResponseToJSON(value?: ListOrderScanFormsResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'data': ((value.data as Array<any>).map(ListOrderScanFormsItemToJSON)),
    'pagination': PaginationToJSON(value.pagination),
    'meta': value.meta,
  };
}

