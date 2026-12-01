import { exists, mapValues } from '../../runtime.ts';
import {
  ListVaultMarketFollowCopyWatchAlertsItem,
  ListVaultMarketFollowCopyWatchAlertsItemFromJSON,
  ListVaultMarketFollowCopyWatchAlertsItemFromJSONTyped,
  ListVaultMarketFollowCopyWatchAlertsItemToJSON,
} from './ListVaultMarketFollowCopyWatchAlertsItem.ts';
import {
  Pagination,
  PaginationFromJSON,
  PaginationFromJSONTyped,
  PaginationToJSON,
} from '../common/Pagination.ts';

/**
 * The canonical collection envelope. The array is ALWAYS under `data`, never under the noun — so one accessor works for every list endpoint.
 */
export interface ListVaultMarketFollowCopyWatchAlertsResponse {
  /**
   * The rows.
   */
  data: Array<ListVaultMarketFollowCopyWatchAlertsItem>;
  pagination?: Pagination;
  /**
   * Endpoint-specific extras that are NOT pagination — e.g. `pendingCents`, `basis`. Omitted when empty.
   */
  meta?: { [key: string]: object; };
}

export function ListVaultMarketFollowCopyWatchAlertsResponseFromJSON(json: any): ListVaultMarketFollowCopyWatchAlertsResponse {
  return ListVaultMarketFollowCopyWatchAlertsResponseFromJSONTyped(json, false);
}

export function ListVaultMarketFollowCopyWatchAlertsResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListVaultMarketFollowCopyWatchAlertsResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'data': ((json['data'] as Array<any>).map(ListVaultMarketFollowCopyWatchAlertsItemFromJSON)),
    'pagination': !exists(json, 'pagination') ? undefined : PaginationFromJSON(json['pagination']),
    'meta': !exists(json, 'meta') ? undefined : json['meta'],
  };
}

export function ListVaultMarketFollowCopyWatchAlertsResponseToJSON(value?: ListVaultMarketFollowCopyWatchAlertsResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'data': ((value.data as Array<any>).map(ListVaultMarketFollowCopyWatchAlertsItemToJSON)),
    'pagination': PaginationToJSON(value.pagination),
    'meta': value.meta,
  };
}

