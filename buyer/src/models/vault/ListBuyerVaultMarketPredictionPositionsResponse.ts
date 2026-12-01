import { exists, mapValues } from '../../runtime.ts';
import {
  ListBuyerVaultMarketPredictionPositionsItem,
  ListBuyerVaultMarketPredictionPositionsItemFromJSON,
  ListBuyerVaultMarketPredictionPositionsItemFromJSONTyped,
  ListBuyerVaultMarketPredictionPositionsItemToJSON,
} from './ListBuyerVaultMarketPredictionPositionsItem.ts';
import {
  Pagination,
  PaginationFromJSON,
  PaginationFromJSONTyped,
  PaginationToJSON,
} from '../common/Pagination.ts';

/**
 * The canonical collection envelope. The array is ALWAYS under `data`, never under the noun — so one accessor works for every list endpoint.
 */
export interface ListBuyerVaultMarketPredictionPositionsResponse {
  /**
   * The rows.
   */
  data: Array<ListBuyerVaultMarketPredictionPositionsItem>;
  pagination?: Pagination;
  /**
   * Endpoint-specific extras that are NOT pagination — e.g. `pendingCents`, `basis`. Omitted when empty.
   */
  meta?: { [key: string]: object; };
}

export function ListBuyerVaultMarketPredictionPositionsResponseFromJSON(json: any): ListBuyerVaultMarketPredictionPositionsResponse {
  return ListBuyerVaultMarketPredictionPositionsResponseFromJSONTyped(json, false);
}

export function ListBuyerVaultMarketPredictionPositionsResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListBuyerVaultMarketPredictionPositionsResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'data': ((json['data'] as Array<any>).map(ListBuyerVaultMarketPredictionPositionsItemFromJSON)),
    'pagination': !exists(json, 'pagination') ? undefined : PaginationFromJSON(json['pagination']),
    'meta': !exists(json, 'meta') ? undefined : json['meta'],
  };
}

export function ListBuyerVaultMarketPredictionPositionsResponseToJSON(value?: ListBuyerVaultMarketPredictionPositionsResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'data': ((value.data as Array<any>).map(ListBuyerVaultMarketPredictionPositionsItemToJSON)),
    'pagination': PaginationToJSON(value.pagination),
    'meta': value.meta,
  };
}

