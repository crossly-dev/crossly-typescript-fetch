import { exists, mapValues } from '../../runtime.ts';
import {
  ListVaultMarketPredictionMarketsItem,
  ListVaultMarketPredictionMarketsItemFromJSON,
  ListVaultMarketPredictionMarketsItemFromJSONTyped,
  ListVaultMarketPredictionMarketsItemToJSON,
} from './ListVaultMarketPredictionMarketsItem.ts';
import {
  Pagination,
  PaginationFromJSON,
  PaginationFromJSONTyped,
  PaginationToJSON,
} from '../common/Pagination.ts';

/**
 * The canonical collection envelope. The array is ALWAYS under `data`, never under the noun — so one accessor works for every list endpoint.
 */
export interface ListVaultMarketPredictionMarketsResponse {
  /**
   * The rows.
   */
  data: Array<ListVaultMarketPredictionMarketsItem>;
  pagination?: Pagination;
  /**
   * Endpoint-specific extras that are NOT pagination — e.g. `pendingCents`, `basis`. Omitted when empty.
   */
  meta?: { [key: string]: object; };
}

export function ListVaultMarketPredictionMarketsResponseFromJSON(json: any): ListVaultMarketPredictionMarketsResponse {
  return ListVaultMarketPredictionMarketsResponseFromJSONTyped(json, false);
}

export function ListVaultMarketPredictionMarketsResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListVaultMarketPredictionMarketsResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'data': ((json['data'] as Array<any>).map(ListVaultMarketPredictionMarketsItemFromJSON)),
    'pagination': !exists(json, 'pagination') ? undefined : PaginationFromJSON(json['pagination']),
    'meta': !exists(json, 'meta') ? undefined : json['meta'],
  };
}

export function ListVaultMarketPredictionMarketsResponseToJSON(value?: ListVaultMarketPredictionMarketsResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'data': ((value.data as Array<any>).map(ListVaultMarketPredictionMarketsItemToJSON)),
    'pagination': PaginationToJSON(value.pagination),
    'meta': value.meta,
  };
}

