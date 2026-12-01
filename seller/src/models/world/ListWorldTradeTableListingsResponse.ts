import { exists, mapValues } from '../../runtime.ts';
import {
  ListWorldTradeTableListingsItem,
  ListWorldTradeTableListingsItemFromJSON,
  ListWorldTradeTableListingsItemFromJSONTyped,
  ListWorldTradeTableListingsItemToJSON,
} from './ListWorldTradeTableListingsItem.ts';
import {
  Pagination,
  PaginationFromJSON,
  PaginationFromJSONTyped,
  PaginationToJSON,
} from '../common/Pagination.ts';

/**
 * The canonical collection envelope. The array is ALWAYS under `data`, never under the noun — so one accessor works for every list endpoint.
 */
export interface ListWorldTradeTableListingsResponse {
  /**
   * The rows.
   */
  data: Array<ListWorldTradeTableListingsItem>;
  pagination?: Pagination;
  /**
   * Endpoint-specific extras that are NOT pagination — e.g. `pendingCents`, `basis`. Omitted when empty.
   */
  meta?: { [key: string]: object; };
}

export function ListWorldTradeTableListingsResponseFromJSON(json: any): ListWorldTradeTableListingsResponse {
  return ListWorldTradeTableListingsResponseFromJSONTyped(json, false);
}

export function ListWorldTradeTableListingsResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListWorldTradeTableListingsResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'data': ((json['data'] as Array<any>).map(ListWorldTradeTableListingsItemFromJSON)),
    'pagination': !exists(json, 'pagination') ? undefined : PaginationFromJSON(json['pagination']),
    'meta': !exists(json, 'meta') ? undefined : json['meta'],
  };
}

export function ListWorldTradeTableListingsResponseToJSON(value?: ListWorldTradeTableListingsResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'data': ((value.data as Array<any>).map(ListWorldTradeTableListingsItemToJSON)),
    'pagination': PaginationToJSON(value.pagination),
    'meta': value.meta,
  };
}

