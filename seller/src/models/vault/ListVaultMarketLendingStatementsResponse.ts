import { exists, mapValues } from '../../runtime.ts';
import {
  ListVaultMarketLendingStatementsItem,
  ListVaultMarketLendingStatementsItemFromJSON,
  ListVaultMarketLendingStatementsItemFromJSONTyped,
  ListVaultMarketLendingStatementsItemToJSON,
} from './ListVaultMarketLendingStatementsItem.ts';
import {
  Pagination,
  PaginationFromJSON,
  PaginationFromJSONTyped,
  PaginationToJSON,
} from '../common/Pagination.ts';

/**
 * The canonical collection envelope. The array is ALWAYS under `data`, never under the noun — so one accessor works for every list endpoint.
 */
export interface ListVaultMarketLendingStatementsResponse {
  /**
   * The rows.
   */
  data: Array<ListVaultMarketLendingStatementsItem>;
  pagination?: Pagination;
  /**
   * Endpoint-specific extras that are NOT pagination — e.g. `pendingCents`, `basis`. Omitted when empty.
   */
  meta?: { [key: string]: object; };
}

export function ListVaultMarketLendingStatementsResponseFromJSON(json: any): ListVaultMarketLendingStatementsResponse {
  return ListVaultMarketLendingStatementsResponseFromJSONTyped(json, false);
}

export function ListVaultMarketLendingStatementsResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListVaultMarketLendingStatementsResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'data': ((json['data'] as Array<any>).map(ListVaultMarketLendingStatementsItemFromJSON)),
    'pagination': !exists(json, 'pagination') ? undefined : PaginationFromJSON(json['pagination']),
    'meta': !exists(json, 'meta') ? undefined : json['meta'],
  };
}

export function ListVaultMarketLendingStatementsResponseToJSON(value?: ListVaultMarketLendingStatementsResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'data': ((value.data as Array<any>).map(ListVaultMarketLendingStatementsItemToJSON)),
    'pagination': PaginationToJSON(value.pagination),
    'meta': value.meta,
  };
}

