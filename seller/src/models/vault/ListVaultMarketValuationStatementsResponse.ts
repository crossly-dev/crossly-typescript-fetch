import { exists, mapValues } from '../../runtime.ts';
import {
  ListVaultMarketValuationStatementsItem,
  ListVaultMarketValuationStatementsItemFromJSON,
  ListVaultMarketValuationStatementsItemFromJSONTyped,
  ListVaultMarketValuationStatementsItemToJSON,
} from './ListVaultMarketValuationStatementsItem.ts';
import {
  Pagination,
  PaginationFromJSON,
  PaginationFromJSONTyped,
  PaginationToJSON,
} from '../common/Pagination.ts';

/**
 * The canonical collection envelope. The array is ALWAYS under `data`, never under the noun — so one accessor works for every list endpoint.
 */
export interface ListVaultMarketValuationStatementsResponse {
  /**
   * The rows.
   */
  data: Array<ListVaultMarketValuationStatementsItem>;
  pagination?: Pagination;
  /**
   * Endpoint-specific extras that are NOT pagination — e.g. `pendingCents`, `basis`. Omitted when empty.
   */
  meta?: { [key: string]: object; };
}

export function ListVaultMarketValuationStatementsResponseFromJSON(json: any): ListVaultMarketValuationStatementsResponse {
  return ListVaultMarketValuationStatementsResponseFromJSONTyped(json, false);
}

export function ListVaultMarketValuationStatementsResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListVaultMarketValuationStatementsResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'data': ((json['data'] as Array<any>).map(ListVaultMarketValuationStatementsItemFromJSON)),
    'pagination': !exists(json, 'pagination') ? undefined : PaginationFromJSON(json['pagination']),
    'meta': !exists(json, 'meta') ? undefined : json['meta'],
  };
}

export function ListVaultMarketValuationStatementsResponseToJSON(value?: ListVaultMarketValuationStatementsResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'data': ((value.data as Array<any>).map(ListVaultMarketValuationStatementsItemToJSON)),
    'pagination': PaginationToJSON(value.pagination),
    'meta': value.meta,
  };
}

