import { exists, mapValues } from '../../runtime.ts';
import {
  ListVaultMarketOracleHistoryItem,
  ListVaultMarketOracleHistoryItemFromJSON,
  ListVaultMarketOracleHistoryItemFromJSONTyped,
  ListVaultMarketOracleHistoryItemToJSON,
} from './ListVaultMarketOracleHistoryItem.ts';
import {
  Pagination,
  PaginationFromJSON,
  PaginationFromJSONTyped,
  PaginationToJSON,
} from '../common/Pagination.ts';

/**
 * The canonical collection envelope. The array is ALWAYS under `data`, never under the noun — so one accessor works for every list endpoint.
 */
export interface ListVaultMarketOracleHistoryResponse {
  /**
   * The rows.
   */
  data: Array<ListVaultMarketOracleHistoryItem>;
  pagination?: Pagination;
  /**
   * Endpoint-specific extras that are NOT pagination — e.g. `pendingCents`, `basis`. Omitted when empty.
   */
  meta?: { [key: string]: object; };
}

export function ListVaultMarketOracleHistoryResponseFromJSON(json: any): ListVaultMarketOracleHistoryResponse {
  return ListVaultMarketOracleHistoryResponseFromJSONTyped(json, false);
}

export function ListVaultMarketOracleHistoryResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListVaultMarketOracleHistoryResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'data': ((json['data'] as Array<any>).map(ListVaultMarketOracleHistoryItemFromJSON)),
    'pagination': !exists(json, 'pagination') ? undefined : PaginationFromJSON(json['pagination']),
    'meta': !exists(json, 'meta') ? undefined : json['meta'],
  };
}

export function ListVaultMarketOracleHistoryResponseToJSON(value?: ListVaultMarketOracleHistoryResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'data': ((value.data as Array<any>).map(ListVaultMarketOracleHistoryItemToJSON)),
    'pagination': PaginationToJSON(value.pagination),
    'meta': value.meta,
  };
}

