import { exists, mapValues } from '../../runtime.ts';
import {
  ListVaultMarketFollowCopyWatchItem,
  ListVaultMarketFollowCopyWatchItemFromJSON,
  ListVaultMarketFollowCopyWatchItemFromJSONTyped,
  ListVaultMarketFollowCopyWatchItemToJSON,
} from './ListVaultMarketFollowCopyWatchItem.ts';
import {
  Pagination,
  PaginationFromJSON,
  PaginationFromJSONTyped,
  PaginationToJSON,
} from '../common/Pagination.ts';

/**
 * The canonical collection envelope. The array is ALWAYS under `data`, never under the noun — so one accessor works for every list endpoint.
 */
export interface ListVaultMarketFollowCopyWatchResponse {
  /**
   * The rows.
   */
  data: Array<ListVaultMarketFollowCopyWatchItem>;
  pagination?: Pagination;
  /**
   * Endpoint-specific extras that are NOT pagination — e.g. `pendingCents`, `basis`. Omitted when empty.
   */
  meta?: { [key: string]: object; };
}

export function ListVaultMarketFollowCopyWatchResponseFromJSON(json: any): ListVaultMarketFollowCopyWatchResponse {
  return ListVaultMarketFollowCopyWatchResponseFromJSONTyped(json, false);
}

export function ListVaultMarketFollowCopyWatchResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListVaultMarketFollowCopyWatchResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'data': ((json['data'] as Array<any>).map(ListVaultMarketFollowCopyWatchItemFromJSON)),
    'pagination': !exists(json, 'pagination') ? undefined : PaginationFromJSON(json['pagination']),
    'meta': !exists(json, 'meta') ? undefined : json['meta'],
  };
}

export function ListVaultMarketFollowCopyWatchResponseToJSON(value?: ListVaultMarketFollowCopyWatchResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'data': ((value.data as Array<any>).map(ListVaultMarketFollowCopyWatchItemToJSON)),
    'pagination': PaginationToJSON(value.pagination),
    'meta': value.meta,
  };
}

