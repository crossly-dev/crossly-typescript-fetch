import { exists, mapValues } from '../../runtime.ts';
import {
  ListVaultMarketEstimatesAccuracyItem,
  ListVaultMarketEstimatesAccuracyItemFromJSON,
  ListVaultMarketEstimatesAccuracyItemFromJSONTyped,
  ListVaultMarketEstimatesAccuracyItemToJSON,
} from './ListVaultMarketEstimatesAccuracyItem.ts';
import {
  Pagination,
  PaginationFromJSON,
  PaginationFromJSONTyped,
  PaginationToJSON,
} from '../common/Pagination.ts';

/**
 * The canonical collection envelope. The array is ALWAYS under `data`, never under the noun — so one accessor works for every list endpoint.
 */
export interface ListVaultMarketEstimatesAccuracyResponse {
  /**
   * The rows.
   */
  data: Array<ListVaultMarketEstimatesAccuracyItem>;
  pagination?: Pagination;
  /**
   * Endpoint-specific extras that are NOT pagination — e.g. `pendingCents`, `basis`. Omitted when empty.
   */
  meta?: { [key: string]: object; };
}

export function ListVaultMarketEstimatesAccuracyResponseFromJSON(json: any): ListVaultMarketEstimatesAccuracyResponse {
  return ListVaultMarketEstimatesAccuracyResponseFromJSONTyped(json, false);
}

export function ListVaultMarketEstimatesAccuracyResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListVaultMarketEstimatesAccuracyResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'data': ((json['data'] as Array<any>).map(ListVaultMarketEstimatesAccuracyItemFromJSON)),
    'pagination': !exists(json, 'pagination') ? undefined : PaginationFromJSON(json['pagination']),
    'meta': !exists(json, 'meta') ? undefined : json['meta'],
  };
}

export function ListVaultMarketEstimatesAccuracyResponseToJSON(value?: ListVaultMarketEstimatesAccuracyResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'data': ((value.data as Array<any>).map(ListVaultMarketEstimatesAccuracyItemToJSON)),
    'pagination': PaginationToJSON(value.pagination),
    'meta': value.meta,
  };
}

