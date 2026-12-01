import { exists, mapValues } from '../../runtime.ts';
import {
  ListVaultMarketVaultSuggestionsItem,
  ListVaultMarketVaultSuggestionsItemFromJSON,
  ListVaultMarketVaultSuggestionsItemFromJSONTyped,
  ListVaultMarketVaultSuggestionsItemToJSON,
} from './ListVaultMarketVaultSuggestionsItem.ts';
import {
  Pagination,
  PaginationFromJSON,
  PaginationFromJSONTyped,
  PaginationToJSON,
} from '../common/Pagination.ts';

/**
 * The canonical collection envelope. The array is ALWAYS under `data`, never under the noun — so one accessor works for every list endpoint.
 */
export interface ListVaultMarketVaultSuggestionsResponse {
  /**
   * The rows.
   */
  data: Array<ListVaultMarketVaultSuggestionsItem>;
  pagination?: Pagination;
  /**
   * Endpoint-specific extras that are NOT pagination — e.g. `pendingCents`, `basis`. Omitted when empty.
   */
  meta?: { [key: string]: object; };
}

export function ListVaultMarketVaultSuggestionsResponseFromJSON(json: any): ListVaultMarketVaultSuggestionsResponse {
  return ListVaultMarketVaultSuggestionsResponseFromJSONTyped(json, false);
}

export function ListVaultMarketVaultSuggestionsResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListVaultMarketVaultSuggestionsResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'data': ((json['data'] as Array<any>).map(ListVaultMarketVaultSuggestionsItemFromJSON)),
    'pagination': !exists(json, 'pagination') ? undefined : PaginationFromJSON(json['pagination']),
    'meta': !exists(json, 'meta') ? undefined : json['meta'],
  };
}

export function ListVaultMarketVaultSuggestionsResponseToJSON(value?: ListVaultMarketVaultSuggestionsResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'data': ((value.data as Array<any>).map(ListVaultMarketVaultSuggestionsItemToJSON)),
    'pagination': PaginationToJSON(value.pagination),
    'meta': value.meta,
  };
}

