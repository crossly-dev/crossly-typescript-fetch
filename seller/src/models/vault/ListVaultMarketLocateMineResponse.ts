import { exists, mapValues } from '../../runtime.ts';
import {
  ListVaultMarketLocateMineItem,
  ListVaultMarketLocateMineItemFromJSON,
  ListVaultMarketLocateMineItemFromJSONTyped,
  ListVaultMarketLocateMineItemToJSON,
} from './ListVaultMarketLocateMineItem.ts';
import {
  Pagination,
  PaginationFromJSON,
  PaginationFromJSONTyped,
  PaginationToJSON,
} from '../common/Pagination.ts';

/**
 * The canonical collection envelope. The array is ALWAYS under `data`, never under the noun — so one accessor works for every list endpoint.
 */
export interface ListVaultMarketLocateMineResponse {
  /**
   * The rows.
   */
  data: Array<ListVaultMarketLocateMineItem>;
  pagination?: Pagination;
  /**
   * Endpoint-specific extras that are NOT pagination — e.g. `pendingCents`, `basis`. Omitted when empty.
   */
  meta?: { [key: string]: object; };
}

export function ListVaultMarketLocateMineResponseFromJSON(json: any): ListVaultMarketLocateMineResponse {
  return ListVaultMarketLocateMineResponseFromJSONTyped(json, false);
}

export function ListVaultMarketLocateMineResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListVaultMarketLocateMineResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'data': ((json['data'] as Array<any>).map(ListVaultMarketLocateMineItemFromJSON)),
    'pagination': !exists(json, 'pagination') ? undefined : PaginationFromJSON(json['pagination']),
    'meta': !exists(json, 'meta') ? undefined : json['meta'],
  };
}

export function ListVaultMarketLocateMineResponseToJSON(value?: ListVaultMarketLocateMineResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'data': ((value.data as Array<any>).map(ListVaultMarketLocateMineItemToJSON)),
    'pagination': PaginationToJSON(value.pagination),
    'meta': value.meta,
  };
}

