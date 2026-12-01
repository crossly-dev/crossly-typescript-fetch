import { exists, mapValues } from '../../runtime.ts';
import {
  ListVaultMarketRfqItem,
  ListVaultMarketRfqItemFromJSON,
  ListVaultMarketRfqItemFromJSONTyped,
  ListVaultMarketRfqItemToJSON,
} from './ListVaultMarketRfqItem.ts';
import {
  Pagination,
  PaginationFromJSON,
  PaginationFromJSONTyped,
  PaginationToJSON,
} from '../common/Pagination.ts';

/**
 * The canonical collection envelope. The array is ALWAYS under `data`, never under the noun — so one accessor works for every list endpoint.
 */
export interface ListVaultMarketRfqResponse {
  /**
   * The rows.
   */
  data: Array<ListVaultMarketRfqItem>;
  pagination?: Pagination;
  /**
   * Endpoint-specific extras that are NOT pagination — e.g. `pendingCents`, `basis`. Omitted when empty.
   */
  meta?: { [key: string]: object; };
}

export function ListVaultMarketRfqResponseFromJSON(json: any): ListVaultMarketRfqResponse {
  return ListVaultMarketRfqResponseFromJSONTyped(json, false);
}

export function ListVaultMarketRfqResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListVaultMarketRfqResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'data': ((json['data'] as Array<any>).map(ListVaultMarketRfqItemFromJSON)),
    'pagination': !exists(json, 'pagination') ? undefined : PaginationFromJSON(json['pagination']),
    'meta': !exists(json, 'meta') ? undefined : json['meta'],
  };
}

export function ListVaultMarketRfqResponseToJSON(value?: ListVaultMarketRfqResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'data': ((value.data as Array<any>).map(ListVaultMarketRfqItemToJSON)),
    'pagination': PaginationToJSON(value.pagination),
    'meta': value.meta,
  };
}

