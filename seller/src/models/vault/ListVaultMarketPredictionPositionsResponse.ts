import { exists, mapValues } from '../../runtime.ts';
import {
  ListVaultMarketPredictionPositionsItem,
  ListVaultMarketPredictionPositionsItemFromJSON,
  ListVaultMarketPredictionPositionsItemFromJSONTyped,
  ListVaultMarketPredictionPositionsItemToJSON,
} from './ListVaultMarketPredictionPositionsItem.ts';
import {
  Pagination,
  PaginationFromJSON,
  PaginationFromJSONTyped,
  PaginationToJSON,
} from '../common/Pagination.ts';

/**
 * The canonical collection envelope. The array is ALWAYS under `data`, never under the noun — so one accessor works for every list endpoint.
 */
export interface ListVaultMarketPredictionPositionsResponse {
  /**
   * The rows.
   */
  data: Array<ListVaultMarketPredictionPositionsItem>;
  pagination?: Pagination;
  /**
   * Endpoint-specific extras that are NOT pagination — e.g. `pendingCents`, `basis`. Omitted when empty.
   */
  meta?: { [key: string]: object; };
}

export function ListVaultMarketPredictionPositionsResponseFromJSON(json: any): ListVaultMarketPredictionPositionsResponse {
  return ListVaultMarketPredictionPositionsResponseFromJSONTyped(json, false);
}

export function ListVaultMarketPredictionPositionsResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListVaultMarketPredictionPositionsResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'data': ((json['data'] as Array<any>).map(ListVaultMarketPredictionPositionsItemFromJSON)),
    'pagination': !exists(json, 'pagination') ? undefined : PaginationFromJSON(json['pagination']),
    'meta': !exists(json, 'meta') ? undefined : json['meta'],
  };
}

export function ListVaultMarketPredictionPositionsResponseToJSON(value?: ListVaultMarketPredictionPositionsResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'data': ((value.data as Array<any>).map(ListVaultMarketPredictionPositionsItemToJSON)),
    'pagination': PaginationToJSON(value.pagination),
    'meta': value.meta,
  };
}

