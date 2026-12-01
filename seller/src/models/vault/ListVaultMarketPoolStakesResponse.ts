import { exists, mapValues } from '../../runtime.ts';
import {
  ListVaultMarketPoolStakesItem,
  ListVaultMarketPoolStakesItemFromJSON,
  ListVaultMarketPoolStakesItemFromJSONTyped,
  ListVaultMarketPoolStakesItemToJSON,
} from './ListVaultMarketPoolStakesItem.ts';
import {
  Pagination,
  PaginationFromJSON,
  PaginationFromJSONTyped,
  PaginationToJSON,
} from '../common/Pagination.ts';

/**
 * The canonical collection envelope. The array is ALWAYS under `data`, never under the noun — so one accessor works for every list endpoint.
 */
export interface ListVaultMarketPoolStakesResponse {
  /**
   * The rows.
   */
  data: Array<ListVaultMarketPoolStakesItem>;
  pagination?: Pagination;
  /**
   * Endpoint-specific extras that are NOT pagination — e.g. `pendingCents`, `basis`. Omitted when empty.
   */
  meta?: { [key: string]: object; };
}

export function ListVaultMarketPoolStakesResponseFromJSON(json: any): ListVaultMarketPoolStakesResponse {
  return ListVaultMarketPoolStakesResponseFromJSONTyped(json, false);
}

export function ListVaultMarketPoolStakesResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListVaultMarketPoolStakesResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'data': ((json['data'] as Array<any>).map(ListVaultMarketPoolStakesItemFromJSON)),
    'pagination': !exists(json, 'pagination') ? undefined : PaginationFromJSON(json['pagination']),
    'meta': !exists(json, 'meta') ? undefined : json['meta'],
  };
}

export function ListVaultMarketPoolStakesResponseToJSON(value?: ListVaultMarketPoolStakesResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'data': ((value.data as Array<any>).map(ListVaultMarketPoolStakesItemToJSON)),
    'pagination': PaginationToJSON(value.pagination),
    'meta': value.meta,
  };
}

