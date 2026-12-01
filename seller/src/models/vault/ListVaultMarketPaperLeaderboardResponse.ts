import { exists, mapValues } from '../../runtime.ts';
import {
  ListVaultMarketPaperLeaderboardItem,
  ListVaultMarketPaperLeaderboardItemFromJSON,
  ListVaultMarketPaperLeaderboardItemFromJSONTyped,
  ListVaultMarketPaperLeaderboardItemToJSON,
} from './ListVaultMarketPaperLeaderboardItem.ts';
import {
  Pagination,
  PaginationFromJSON,
  PaginationFromJSONTyped,
  PaginationToJSON,
} from '../common/Pagination.ts';

/**
 * The canonical collection envelope. The array is ALWAYS under `data`, never under the noun — so one accessor works for every list endpoint.
 */
export interface ListVaultMarketPaperLeaderboardResponse {
  /**
   * The rows.
   */
  data: Array<ListVaultMarketPaperLeaderboardItem>;
  pagination?: Pagination;
  /**
   * Endpoint-specific extras that are NOT pagination — e.g. `pendingCents`, `basis`. Omitted when empty.
   */
  meta?: { [key: string]: object; };
}

export function ListVaultMarketPaperLeaderboardResponseFromJSON(json: any): ListVaultMarketPaperLeaderboardResponse {
  return ListVaultMarketPaperLeaderboardResponseFromJSONTyped(json, false);
}

export function ListVaultMarketPaperLeaderboardResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListVaultMarketPaperLeaderboardResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'data': ((json['data'] as Array<any>).map(ListVaultMarketPaperLeaderboardItemFromJSON)),
    'pagination': !exists(json, 'pagination') ? undefined : PaginationFromJSON(json['pagination']),
    'meta': !exists(json, 'meta') ? undefined : json['meta'],
  };
}

export function ListVaultMarketPaperLeaderboardResponseToJSON(value?: ListVaultMarketPaperLeaderboardResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'data': ((value.data as Array<any>).map(ListVaultMarketPaperLeaderboardItemToJSON)),
    'pagination': PaginationToJSON(value.pagination),
    'meta': value.meta,
  };
}

