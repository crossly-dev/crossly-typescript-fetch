import { exists, mapValues } from '../../runtime.ts';
import {
  ListVaultMarketFollowLeaderboardsItem,
  ListVaultMarketFollowLeaderboardsItemFromJSON,
  ListVaultMarketFollowLeaderboardsItemFromJSONTyped,
  ListVaultMarketFollowLeaderboardsItemToJSON,
} from './ListVaultMarketFollowLeaderboardsItem.ts';
import {
  Pagination,
  PaginationFromJSON,
  PaginationFromJSONTyped,
  PaginationToJSON,
} from '../common/Pagination.ts';

/**
 * The canonical collection envelope. The array is ALWAYS under `data`, never under the noun — so one accessor works for every list endpoint.
 */
export interface ListVaultMarketFollowLeaderboardsResponse {
  /**
   * The rows.
   */
  data: Array<ListVaultMarketFollowLeaderboardsItem>;
  pagination?: Pagination;
  /**
   * Endpoint-specific extras that are NOT pagination — e.g. `pendingCents`, `basis`. Omitted when empty.
   */
  meta?: { [key: string]: object; };
}

export function ListVaultMarketFollowLeaderboardsResponseFromJSON(json: any): ListVaultMarketFollowLeaderboardsResponse {
  return ListVaultMarketFollowLeaderboardsResponseFromJSONTyped(json, false);
}

export function ListVaultMarketFollowLeaderboardsResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListVaultMarketFollowLeaderboardsResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'data': ((json['data'] as Array<any>).map(ListVaultMarketFollowLeaderboardsItemFromJSON)),
    'pagination': !exists(json, 'pagination') ? undefined : PaginationFromJSON(json['pagination']),
    'meta': !exists(json, 'meta') ? undefined : json['meta'],
  };
}

export function ListVaultMarketFollowLeaderboardsResponseToJSON(value?: ListVaultMarketFollowLeaderboardsResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'data': ((value.data as Array<any>).map(ListVaultMarketFollowLeaderboardsItemToJSON)),
    'pagination': PaginationToJSON(value.pagination),
    'meta': value.meta,
  };
}

