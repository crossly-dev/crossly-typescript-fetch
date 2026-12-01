import { exists, mapValues } from '../../runtime.ts';
import {
  ListBuyerVaultMarketPredictionMarketsItem,
  ListBuyerVaultMarketPredictionMarketsItemFromJSON,
  ListBuyerVaultMarketPredictionMarketsItemFromJSONTyped,
  ListBuyerVaultMarketPredictionMarketsItemToJSON,
} from './ListBuyerVaultMarketPredictionMarketsItem.ts';
import {
  Pagination,
  PaginationFromJSON,
  PaginationFromJSONTyped,
  PaginationToJSON,
} from '../common/Pagination.ts';

/**
 * The canonical collection envelope. The array is ALWAYS under `data`, never under the noun — so one accessor works for every list endpoint.
 */
export interface ListBuyerVaultMarketPredictionMarketsResponse {
  /**
   * The rows.
   */
  data: Array<ListBuyerVaultMarketPredictionMarketsItem>;
  pagination?: Pagination;
  /**
   * Endpoint-specific extras that are NOT pagination — e.g. `pendingCents`, `basis`. Omitted when empty.
   */
  meta?: { [key: string]: object; };
}

export function ListBuyerVaultMarketPredictionMarketsResponseFromJSON(json: any): ListBuyerVaultMarketPredictionMarketsResponse {
  return ListBuyerVaultMarketPredictionMarketsResponseFromJSONTyped(json, false);
}

export function ListBuyerVaultMarketPredictionMarketsResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListBuyerVaultMarketPredictionMarketsResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'data': ((json['data'] as Array<any>).map(ListBuyerVaultMarketPredictionMarketsItemFromJSON)),
    'pagination': !exists(json, 'pagination') ? undefined : PaginationFromJSON(json['pagination']),
    'meta': !exists(json, 'meta') ? undefined : json['meta'],
  };
}

export function ListBuyerVaultMarketPredictionMarketsResponseToJSON(value?: ListBuyerVaultMarketPredictionMarketsResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'data': ((value.data as Array<any>).map(ListBuyerVaultMarketPredictionMarketsItemToJSON)),
    'pagination': PaginationToJSON(value.pagination),
    'meta': value.meta,
  };
}

