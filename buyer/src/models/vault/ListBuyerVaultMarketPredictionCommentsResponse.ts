import { exists, mapValues } from '../../runtime.ts';
import {
  ListBuyerVaultMarketPredictionCommentsItem,
  ListBuyerVaultMarketPredictionCommentsItemFromJSON,
  ListBuyerVaultMarketPredictionCommentsItemFromJSONTyped,
  ListBuyerVaultMarketPredictionCommentsItemToJSON,
} from './ListBuyerVaultMarketPredictionCommentsItem.ts';
import {
  Pagination,
  PaginationFromJSON,
  PaginationFromJSONTyped,
  PaginationToJSON,
} from '../common/Pagination.ts';

/**
 * The canonical collection envelope. The array is ALWAYS under `data`, never under the noun — so one accessor works for every list endpoint.
 */
export interface ListBuyerVaultMarketPredictionCommentsResponse {
  /**
   * The rows.
   */
  data: Array<ListBuyerVaultMarketPredictionCommentsItem>;
  pagination?: Pagination;
  /**
   * Endpoint-specific extras that are NOT pagination — e.g. `pendingCents`, `basis`. Omitted when empty.
   */
  meta?: { [key: string]: object; };
}

export function ListBuyerVaultMarketPredictionCommentsResponseFromJSON(json: any): ListBuyerVaultMarketPredictionCommentsResponse {
  return ListBuyerVaultMarketPredictionCommentsResponseFromJSONTyped(json, false);
}

export function ListBuyerVaultMarketPredictionCommentsResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListBuyerVaultMarketPredictionCommentsResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'data': ((json['data'] as Array<any>).map(ListBuyerVaultMarketPredictionCommentsItemFromJSON)),
    'pagination': !exists(json, 'pagination') ? undefined : PaginationFromJSON(json['pagination']),
    'meta': !exists(json, 'meta') ? undefined : json['meta'],
  };
}

export function ListBuyerVaultMarketPredictionCommentsResponseToJSON(value?: ListBuyerVaultMarketPredictionCommentsResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'data': ((value.data as Array<any>).map(ListBuyerVaultMarketPredictionCommentsItemToJSON)),
    'pagination': PaginationToJSON(value.pagination),
    'meta': value.meta,
  };
}

