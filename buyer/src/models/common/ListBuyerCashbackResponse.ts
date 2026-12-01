import { exists, mapValues } from '../../runtime.ts';
import {
  ListBuyerCashbackItem,
  ListBuyerCashbackItemFromJSON,
  ListBuyerCashbackItemFromJSONTyped,
  ListBuyerCashbackItemToJSON,
} from './ListBuyerCashbackItem.ts';
import {
  Pagination,
  PaginationFromJSON,
  PaginationFromJSONTyped,
  PaginationToJSON,
} from './Pagination.ts';

/**
 * The canonical collection envelope. The array is ALWAYS under `data`, never under the noun — so one accessor works for every list endpoint.
 */
export interface ListBuyerCashbackResponse {
  /**
   * The rows.
   */
  data: Array<ListBuyerCashbackItem>;
  pagination?: Pagination;
  /**
   * Endpoint-specific extras that are NOT pagination — e.g. `pendingCents`, `basis`. Omitted when empty.
   */
  meta?: { [key: string]: object; };
}

export function ListBuyerCashbackResponseFromJSON(json: any): ListBuyerCashbackResponse {
  return ListBuyerCashbackResponseFromJSONTyped(json, false);
}

export function ListBuyerCashbackResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListBuyerCashbackResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'data': ((json['data'] as Array<any>).map(ListBuyerCashbackItemFromJSON)),
    'pagination': !exists(json, 'pagination') ? undefined : PaginationFromJSON(json['pagination']),
    'meta': !exists(json, 'meta') ? undefined : json['meta'],
  };
}

export function ListBuyerCashbackResponseToJSON(value?: ListBuyerCashbackResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'data': ((value.data as Array<any>).map(ListBuyerCashbackItemToJSON)),
    'pagination': PaginationToJSON(value.pagination),
    'meta': value.meta,
  };
}

