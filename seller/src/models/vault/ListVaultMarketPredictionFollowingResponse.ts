import { exists, mapValues } from '../../runtime.ts';
import {
  ListVaultMarketPredictionFollowingItem,
  ListVaultMarketPredictionFollowingItemFromJSON,
  ListVaultMarketPredictionFollowingItemFromJSONTyped,
  ListVaultMarketPredictionFollowingItemToJSON,
} from './ListVaultMarketPredictionFollowingItem.ts';
import {
  Pagination,
  PaginationFromJSON,
  PaginationFromJSONTyped,
  PaginationToJSON,
} from '../common/Pagination.ts';

/**
 * The canonical collection envelope. The array is ALWAYS under `data`, never under the noun — so one accessor works for every list endpoint.
 */
export interface ListVaultMarketPredictionFollowingResponse {
  /**
   * The rows.
   */
  data: Array<ListVaultMarketPredictionFollowingItem>;
  pagination?: Pagination;
  /**
   * Endpoint-specific extras that are NOT pagination — e.g. `pendingCents`, `basis`. Omitted when empty.
   */
  meta?: { [key: string]: object; };
}

export function ListVaultMarketPredictionFollowingResponseFromJSON(json: any): ListVaultMarketPredictionFollowingResponse {
  return ListVaultMarketPredictionFollowingResponseFromJSONTyped(json, false);
}

export function ListVaultMarketPredictionFollowingResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListVaultMarketPredictionFollowingResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'data': ((json['data'] as Array<any>).map(ListVaultMarketPredictionFollowingItemFromJSON)),
    'pagination': !exists(json, 'pagination') ? undefined : PaginationFromJSON(json['pagination']),
    'meta': !exists(json, 'meta') ? undefined : json['meta'],
  };
}

export function ListVaultMarketPredictionFollowingResponseToJSON(value?: ListVaultMarketPredictionFollowingResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'data': ((value.data as Array<any>).map(ListVaultMarketPredictionFollowingItemToJSON)),
    'pagination': PaginationToJSON(value.pagination),
    'meta': value.meta,
  };
}

