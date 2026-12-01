import { exists, mapValues } from '../../runtime.ts';
import {
  ListVaultMarketFeedItem,
  ListVaultMarketFeedItemFromJSON,
  ListVaultMarketFeedItemFromJSONTyped,
  ListVaultMarketFeedItemToJSON,
} from './ListVaultMarketFeedItem.ts';
import {
  Pagination,
  PaginationFromJSON,
  PaginationFromJSONTyped,
  PaginationToJSON,
} from '../common/Pagination.ts';

/**
 * The canonical collection envelope. The array is ALWAYS under `data`, never under the noun — so one accessor works for every list endpoint.
 */
export interface ListVaultMarketFeedResponse {
  /**
   * The rows.
   */
  data: Array<ListVaultMarketFeedItem>;
  pagination?: Pagination;
  /**
   * Endpoint-specific extras that are NOT pagination — e.g. `pendingCents`, `basis`. Omitted when empty.
   */
  meta?: { [key: string]: object; };
}

export function ListVaultMarketFeedResponseFromJSON(json: any): ListVaultMarketFeedResponse {
  return ListVaultMarketFeedResponseFromJSONTyped(json, false);
}

export function ListVaultMarketFeedResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListVaultMarketFeedResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'data': ((json['data'] as Array<any>).map(ListVaultMarketFeedItemFromJSON)),
    'pagination': !exists(json, 'pagination') ? undefined : PaginationFromJSON(json['pagination']),
    'meta': !exists(json, 'meta') ? undefined : json['meta'],
  };
}

export function ListVaultMarketFeedResponseToJSON(value?: ListVaultMarketFeedResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'data': ((value.data as Array<any>).map(ListVaultMarketFeedItemToJSON)),
    'pagination': PaginationToJSON(value.pagination),
    'meta': value.meta,
  };
}

