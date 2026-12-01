import { exists, mapValues } from '../../runtime.ts';
import {
  ListVaultMarketFollowFeedItem,
  ListVaultMarketFollowFeedItemFromJSON,
  ListVaultMarketFollowFeedItemFromJSONTyped,
  ListVaultMarketFollowFeedItemToJSON,
} from './ListVaultMarketFollowFeedItem.ts';
import {
  Pagination,
  PaginationFromJSON,
  PaginationFromJSONTyped,
  PaginationToJSON,
} from '../common/Pagination.ts';

/**
 * The canonical collection envelope. The array is ALWAYS under `data`, never under the noun — so one accessor works for every list endpoint.
 */
export interface ListVaultMarketFollowFeedResponse {
  /**
   * The rows.
   */
  data: Array<ListVaultMarketFollowFeedItem>;
  pagination?: Pagination;
  /**
   * Endpoint-specific extras that are NOT pagination — e.g. `pendingCents`, `basis`. Omitted when empty.
   */
  meta?: { [key: string]: object; };
}

export function ListVaultMarketFollowFeedResponseFromJSON(json: any): ListVaultMarketFollowFeedResponse {
  return ListVaultMarketFollowFeedResponseFromJSONTyped(json, false);
}

export function ListVaultMarketFollowFeedResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListVaultMarketFollowFeedResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'data': ((json['data'] as Array<any>).map(ListVaultMarketFollowFeedItemFromJSON)),
    'pagination': !exists(json, 'pagination') ? undefined : PaginationFromJSON(json['pagination']),
    'meta': !exists(json, 'meta') ? undefined : json['meta'],
  };
}

export function ListVaultMarketFollowFeedResponseToJSON(value?: ListVaultMarketFollowFeedResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'data': ((value.data as Array<any>).map(ListVaultMarketFollowFeedItemToJSON)),
    'pagination': PaginationToJSON(value.pagination),
    'meta': value.meta,
  };
}

