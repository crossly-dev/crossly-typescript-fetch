import { exists, mapValues } from '../../runtime.ts';
import {
  ListVaultMarketPortfolioMarginHistoryItem,
  ListVaultMarketPortfolioMarginHistoryItemFromJSON,
  ListVaultMarketPortfolioMarginHistoryItemFromJSONTyped,
  ListVaultMarketPortfolioMarginHistoryItemToJSON,
} from './ListVaultMarketPortfolioMarginHistoryItem.ts';
import {
  Pagination,
  PaginationFromJSON,
  PaginationFromJSONTyped,
  PaginationToJSON,
} from '../common/Pagination.ts';

/**
 * The canonical collection envelope. The array is ALWAYS under `data`, never under the noun — so one accessor works for every list endpoint.
 */
export interface ListVaultMarketPortfolioMarginHistoryResponse {
  /**
   * The rows.
   */
  data: Array<ListVaultMarketPortfolioMarginHistoryItem>;
  pagination?: Pagination;
  /**
   * Endpoint-specific extras that are NOT pagination — e.g. `pendingCents`, `basis`. Omitted when empty.
   */
  meta?: { [key: string]: object; };
}

export function ListVaultMarketPortfolioMarginHistoryResponseFromJSON(json: any): ListVaultMarketPortfolioMarginHistoryResponse {
  return ListVaultMarketPortfolioMarginHistoryResponseFromJSONTyped(json, false);
}

export function ListVaultMarketPortfolioMarginHistoryResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListVaultMarketPortfolioMarginHistoryResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'data': ((json['data'] as Array<any>).map(ListVaultMarketPortfolioMarginHistoryItemFromJSON)),
    'pagination': !exists(json, 'pagination') ? undefined : PaginationFromJSON(json['pagination']),
    'meta': !exists(json, 'meta') ? undefined : json['meta'],
  };
}

export function ListVaultMarketPortfolioMarginHistoryResponseToJSON(value?: ListVaultMarketPortfolioMarginHistoryResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'data': ((value.data as Array<any>).map(ListVaultMarketPortfolioMarginHistoryItemToJSON)),
    'pagination': PaginationToJSON(value.pagination),
    'meta': value.meta,
  };
}

