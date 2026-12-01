import { exists, mapValues } from '../../runtime.ts';
import {
  ListVaultMarketProCandlesItem,
  ListVaultMarketProCandlesItemFromJSON,
  ListVaultMarketProCandlesItemFromJSONTyped,
  ListVaultMarketProCandlesItemToJSON,
} from './ListVaultMarketProCandlesItem.ts';
import {
  Pagination,
  PaginationFromJSON,
  PaginationFromJSONTyped,
  PaginationToJSON,
} from '../common/Pagination.ts';

/**
 * The canonical collection envelope. The array is ALWAYS under `data`, never under the noun — so one accessor works for every list endpoint.
 */
export interface ListVaultMarketProCandlesResponse {
  /**
   * The rows.
   */
  data: Array<ListVaultMarketProCandlesItem>;
  pagination?: Pagination;
  /**
   * Endpoint-specific extras that are NOT pagination — e.g. `pendingCents`, `basis`. Omitted when empty.
   */
  meta?: { [key: string]: object; };
}

export function ListVaultMarketProCandlesResponseFromJSON(json: any): ListVaultMarketProCandlesResponse {
  return ListVaultMarketProCandlesResponseFromJSONTyped(json, false);
}

export function ListVaultMarketProCandlesResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListVaultMarketProCandlesResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'data': ((json['data'] as Array<any>).map(ListVaultMarketProCandlesItemFromJSON)),
    'pagination': !exists(json, 'pagination') ? undefined : PaginationFromJSON(json['pagination']),
    'meta': !exists(json, 'meta') ? undefined : json['meta'],
  };
}

export function ListVaultMarketProCandlesResponseToJSON(value?: ListVaultMarketProCandlesResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'data': ((value.data as Array<any>).map(ListVaultMarketProCandlesItemToJSON)),
    'pagination': PaginationToJSON(value.pagination),
    'meta': value.meta,
  };
}

