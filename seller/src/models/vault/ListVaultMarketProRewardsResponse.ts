import { exists, mapValues } from '../../runtime.ts';
import {
  ListVaultMarketProRewardsItem,
  ListVaultMarketProRewardsItemFromJSON,
  ListVaultMarketProRewardsItemFromJSONTyped,
  ListVaultMarketProRewardsItemToJSON,
} from './ListVaultMarketProRewardsItem.ts';
import {
  Pagination,
  PaginationFromJSON,
  PaginationFromJSONTyped,
  PaginationToJSON,
} from '../common/Pagination.ts';

/**
 * The canonical collection envelope. The array is ALWAYS under `data`, never under the noun — so one accessor works for every list endpoint.
 */
export interface ListVaultMarketProRewardsResponse {
  /**
   * The rows.
   */
  data: Array<ListVaultMarketProRewardsItem>;
  pagination?: Pagination;
  /**
   * Endpoint-specific extras that are NOT pagination — e.g. `pendingCents`, `basis`. Omitted when empty.
   */
  meta?: { [key: string]: object; };
}

export function ListVaultMarketProRewardsResponseFromJSON(json: any): ListVaultMarketProRewardsResponse {
  return ListVaultMarketProRewardsResponseFromJSONTyped(json, false);
}

export function ListVaultMarketProRewardsResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListVaultMarketProRewardsResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'data': ((json['data'] as Array<any>).map(ListVaultMarketProRewardsItemFromJSON)),
    'pagination': !exists(json, 'pagination') ? undefined : PaginationFromJSON(json['pagination']),
    'meta': !exists(json, 'meta') ? undefined : json['meta'],
  };
}

export function ListVaultMarketProRewardsResponseToJSON(value?: ListVaultMarketProRewardsResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'data': ((value.data as Array<any>).map(ListVaultMarketProRewardsItemToJSON)),
    'pagination': PaginationToJSON(value.pagination),
    'meta': value.meta,
  };
}

