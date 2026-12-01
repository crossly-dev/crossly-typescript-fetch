import { exists, mapValues } from '../../runtime.ts';
import {
  ListVaultMarketCollectionWorthItem,
  ListVaultMarketCollectionWorthItemFromJSON,
  ListVaultMarketCollectionWorthItemFromJSONTyped,
  ListVaultMarketCollectionWorthItemToJSON,
} from './ListVaultMarketCollectionWorthItem.ts';
import {
  Pagination,
  PaginationFromJSON,
  PaginationFromJSONTyped,
  PaginationToJSON,
} from '../common/Pagination.ts';

/**
 * The canonical collection envelope. The array is ALWAYS under `data`, never under the noun — so one accessor works for every list endpoint.
 */
export interface ListVaultMarketCollectionWorthResponse {
  /**
   * The rows.
   */
  data: Array<ListVaultMarketCollectionWorthItem>;
  pagination?: Pagination;
  /**
   * Endpoint-specific extras that are NOT pagination — e.g. `pendingCents`, `basis`. Omitted when empty.
   */
  meta?: { [key: string]: object; };
}

export function ListVaultMarketCollectionWorthResponseFromJSON(json: any): ListVaultMarketCollectionWorthResponse {
  return ListVaultMarketCollectionWorthResponseFromJSONTyped(json, false);
}

export function ListVaultMarketCollectionWorthResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListVaultMarketCollectionWorthResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'data': ((json['data'] as Array<any>).map(ListVaultMarketCollectionWorthItemFromJSON)),
    'pagination': !exists(json, 'pagination') ? undefined : PaginationFromJSON(json['pagination']),
    'meta': !exists(json, 'meta') ? undefined : json['meta'],
  };
}

export function ListVaultMarketCollectionWorthResponseToJSON(value?: ListVaultMarketCollectionWorthResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'data': ((value.data as Array<any>).map(ListVaultMarketCollectionWorthItemToJSON)),
    'pagination': PaginationToJSON(value.pagination),
    'meta': value.meta,
  };
}

