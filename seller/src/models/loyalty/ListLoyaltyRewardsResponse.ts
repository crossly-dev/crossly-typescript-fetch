import { exists, mapValues } from '../../runtime.ts';
import {
  ListLoyaltyRewardsItem,
  ListLoyaltyRewardsItemFromJSON,
  ListLoyaltyRewardsItemFromJSONTyped,
  ListLoyaltyRewardsItemToJSON,
} from './ListLoyaltyRewardsItem.ts';
import {
  Pagination,
  PaginationFromJSON,
  PaginationFromJSONTyped,
  PaginationToJSON,
} from '../common/Pagination.ts';

/**
 * The canonical collection envelope. The array is ALWAYS under `data`, never under the noun — so one accessor works for every list endpoint.
 */
export interface ListLoyaltyRewardsResponse {
  /**
   * The rows.
   */
  data: Array<ListLoyaltyRewardsItem>;
  pagination?: Pagination;
  /**
   * Endpoint-specific extras that are NOT pagination — e.g. `pendingCents`, `basis`. Omitted when empty.
   */
  meta?: { [key: string]: object; };
}

export function ListLoyaltyRewardsResponseFromJSON(json: any): ListLoyaltyRewardsResponse {
  return ListLoyaltyRewardsResponseFromJSONTyped(json, false);
}

export function ListLoyaltyRewardsResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListLoyaltyRewardsResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'data': ((json['data'] as Array<any>).map(ListLoyaltyRewardsItemFromJSON)),
    'pagination': !exists(json, 'pagination') ? undefined : PaginationFromJSON(json['pagination']),
    'meta': !exists(json, 'meta') ? undefined : json['meta'],
  };
}

export function ListLoyaltyRewardsResponseToJSON(value?: ListLoyaltyRewardsResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'data': ((value.data as Array<any>).map(ListLoyaltyRewardsItemToJSON)),
    'pagination': PaginationToJSON(value.pagination),
    'meta': value.meta,
  };
}

