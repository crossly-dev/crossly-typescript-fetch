import { exists, mapValues } from '../../runtime.ts';
import {
  ListVaultMarketCreditItem,
  ListVaultMarketCreditItemFromJSON,
  ListVaultMarketCreditItemFromJSONTyped,
  ListVaultMarketCreditItemToJSON,
} from './ListVaultMarketCreditItem.ts';
import {
  Pagination,
  PaginationFromJSON,
  PaginationFromJSONTyped,
  PaginationToJSON,
} from '../common/Pagination.ts';

/**
 * The canonical collection envelope. The array is ALWAYS under `data`, never under the noun — so one accessor works for every list endpoint.
 */
export interface ListVaultMarketCreditResponse {
  /**
   * The rows.
   */
  data: Array<ListVaultMarketCreditItem>;
  pagination?: Pagination;
  /**
   * Endpoint-specific extras that are NOT pagination — e.g. `pendingCents`, `basis`. Omitted when empty.
   */
  meta?: { [key: string]: object; };
}

export function ListVaultMarketCreditResponseFromJSON(json: any): ListVaultMarketCreditResponse {
  return ListVaultMarketCreditResponseFromJSONTyped(json, false);
}

export function ListVaultMarketCreditResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListVaultMarketCreditResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'data': ((json['data'] as Array<any>).map(ListVaultMarketCreditItemFromJSON)),
    'pagination': !exists(json, 'pagination') ? undefined : PaginationFromJSON(json['pagination']),
    'meta': !exists(json, 'meta') ? undefined : json['meta'],
  };
}

export function ListVaultMarketCreditResponseToJSON(value?: ListVaultMarketCreditResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'data': ((value.data as Array<any>).map(ListVaultMarketCreditItemToJSON)),
    'pagination': PaginationToJSON(value.pagination),
    'meta': value.meta,
  };
}

