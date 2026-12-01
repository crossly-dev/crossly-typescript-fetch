import { exists, mapValues } from '../../runtime.ts';
import {
  ListVaultMarketRecurringRunsItem,
  ListVaultMarketRecurringRunsItemFromJSON,
  ListVaultMarketRecurringRunsItemFromJSONTyped,
  ListVaultMarketRecurringRunsItemToJSON,
} from './ListVaultMarketRecurringRunsItem.ts';
import {
  Pagination,
  PaginationFromJSON,
  PaginationFromJSONTyped,
  PaginationToJSON,
} from '../common/Pagination.ts';

/**
 * The canonical collection envelope. The array is ALWAYS under `data`, never under the noun — so one accessor works for every list endpoint.
 */
export interface ListVaultMarketRecurringRunsResponse {
  /**
   * The rows.
   */
  data: Array<ListVaultMarketRecurringRunsItem>;
  pagination?: Pagination;
  /**
   * Endpoint-specific extras that are NOT pagination — e.g. `pendingCents`, `basis`. Omitted when empty.
   */
  meta?: { [key: string]: object; };
}

export function ListVaultMarketRecurringRunsResponseFromJSON(json: any): ListVaultMarketRecurringRunsResponse {
  return ListVaultMarketRecurringRunsResponseFromJSONTyped(json, false);
}

export function ListVaultMarketRecurringRunsResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListVaultMarketRecurringRunsResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'data': ((json['data'] as Array<any>).map(ListVaultMarketRecurringRunsItemFromJSON)),
    'pagination': !exists(json, 'pagination') ? undefined : PaginationFromJSON(json['pagination']),
    'meta': !exists(json, 'meta') ? undefined : json['meta'],
  };
}

export function ListVaultMarketRecurringRunsResponseToJSON(value?: ListVaultMarketRecurringRunsResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'data': ((value.data as Array<any>).map(ListVaultMarketRecurringRunsItemToJSON)),
    'pagination': PaginationToJSON(value.pagination),
    'meta': value.meta,
  };
}

