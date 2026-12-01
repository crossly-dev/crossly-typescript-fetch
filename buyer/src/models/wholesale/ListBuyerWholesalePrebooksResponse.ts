import { exists, mapValues } from '../../runtime.ts';
import {
  ListBuyerWholesalePrebooksItem,
  ListBuyerWholesalePrebooksItemFromJSON,
  ListBuyerWholesalePrebooksItemFromJSONTyped,
  ListBuyerWholesalePrebooksItemToJSON,
} from './ListBuyerWholesalePrebooksItem.ts';
import {
  Pagination,
  PaginationFromJSON,
  PaginationFromJSONTyped,
  PaginationToJSON,
} from '../common/Pagination.ts';

/**
 * The canonical collection envelope. The array is ALWAYS under `data`, never under the noun — so one accessor works for every list endpoint.
 */
export interface ListBuyerWholesalePrebooksResponse {
  /**
   * The rows.
   */
  data: Array<ListBuyerWholesalePrebooksItem>;
  pagination?: Pagination;
  /**
   * Endpoint-specific extras that are NOT pagination — e.g. `pendingCents`, `basis`. Omitted when empty.
   */
  meta?: { [key: string]: object; };
}

export function ListBuyerWholesalePrebooksResponseFromJSON(json: any): ListBuyerWholesalePrebooksResponse {
  return ListBuyerWholesalePrebooksResponseFromJSONTyped(json, false);
}

export function ListBuyerWholesalePrebooksResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListBuyerWholesalePrebooksResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'data': ((json['data'] as Array<any>).map(ListBuyerWholesalePrebooksItemFromJSON)),
    'pagination': !exists(json, 'pagination') ? undefined : PaginationFromJSON(json['pagination']),
    'meta': !exists(json, 'meta') ? undefined : json['meta'],
  };
}

export function ListBuyerWholesalePrebooksResponseToJSON(value?: ListBuyerWholesalePrebooksResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'data': ((value.data as Array<any>).map(ListBuyerWholesalePrebooksItemToJSON)),
    'pagination': PaginationToJSON(value.pagination),
    'meta': value.meta,
  };
}

