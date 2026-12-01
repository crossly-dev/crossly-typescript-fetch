import { exists, mapValues } from '../../runtime.ts';
import {
  ListVaultMarketSupplyDeclaredValuesItem,
  ListVaultMarketSupplyDeclaredValuesItemFromJSON,
  ListVaultMarketSupplyDeclaredValuesItemFromJSONTyped,
  ListVaultMarketSupplyDeclaredValuesItemToJSON,
} from './ListVaultMarketSupplyDeclaredValuesItem.ts';
import {
  Pagination,
  PaginationFromJSON,
  PaginationFromJSONTyped,
  PaginationToJSON,
} from '../common/Pagination.ts';

/**
 * The canonical collection envelope. The array is ALWAYS under `data`, never under the noun — so one accessor works for every list endpoint.
 */
export interface ListVaultMarketSupplyDeclaredValuesResponse {
  /**
   * The rows.
   */
  data: Array<ListVaultMarketSupplyDeclaredValuesItem>;
  pagination?: Pagination;
  /**
   * Endpoint-specific extras that are NOT pagination — e.g. `pendingCents`, `basis`. Omitted when empty.
   */
  meta?: { [key: string]: object; };
}

export function ListVaultMarketSupplyDeclaredValuesResponseFromJSON(json: any): ListVaultMarketSupplyDeclaredValuesResponse {
  return ListVaultMarketSupplyDeclaredValuesResponseFromJSONTyped(json, false);
}

export function ListVaultMarketSupplyDeclaredValuesResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListVaultMarketSupplyDeclaredValuesResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'data': ((json['data'] as Array<any>).map(ListVaultMarketSupplyDeclaredValuesItemFromJSON)),
    'pagination': !exists(json, 'pagination') ? undefined : PaginationFromJSON(json['pagination']),
    'meta': !exists(json, 'meta') ? undefined : json['meta'],
  };
}

export function ListVaultMarketSupplyDeclaredValuesResponseToJSON(value?: ListVaultMarketSupplyDeclaredValuesResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'data': ((value.data as Array<any>).map(ListVaultMarketSupplyDeclaredValuesItemToJSON)),
    'pagination': PaginationToJSON(value.pagination),
    'meta': value.meta,
  };
}

