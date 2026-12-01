import { exists, mapValues } from '../../runtime.ts';
import {
  ListBuyerStoreCreditItem,
  ListBuyerStoreCreditItemFromJSON,
  ListBuyerStoreCreditItemFromJSONTyped,
  ListBuyerStoreCreditItemToJSON,
} from './ListBuyerStoreCreditItem.ts';
import {
  Pagination,
  PaginationFromJSON,
  PaginationFromJSONTyped,
  PaginationToJSON,
} from '../common/Pagination.ts';

/**
 * The canonical collection envelope. The array is ALWAYS under `data`, never under the noun — so one accessor works for every list endpoint.
 */
export interface ListBuyerStoreCreditResponse {
  /**
   * The rows.
   */
  data: Array<ListBuyerStoreCreditItem>;
  pagination?: Pagination;
  /**
   * Endpoint-specific extras that are NOT pagination — e.g. `pendingCents`, `basis`. Omitted when empty.
   */
  meta?: { [key: string]: object; };
}

export function ListBuyerStoreCreditResponseFromJSON(json: any): ListBuyerStoreCreditResponse {
  return ListBuyerStoreCreditResponseFromJSONTyped(json, false);
}

export function ListBuyerStoreCreditResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListBuyerStoreCreditResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'data': ((json['data'] as Array<any>).map(ListBuyerStoreCreditItemFromJSON)),
    'pagination': !exists(json, 'pagination') ? undefined : PaginationFromJSON(json['pagination']),
    'meta': !exists(json, 'meta') ? undefined : json['meta'],
  };
}

export function ListBuyerStoreCreditResponseToJSON(value?: ListBuyerStoreCreditResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'data': ((value.data as Array<any>).map(ListBuyerStoreCreditItemToJSON)),
    'pagination': PaginationToJSON(value.pagination),
    'meta': value.meta,
  };
}

