import { exists, mapValues } from '../../runtime.ts';
import {
  ListVaultMarketPredictionOrdersItem,
  ListVaultMarketPredictionOrdersItemFromJSON,
  ListVaultMarketPredictionOrdersItemFromJSONTyped,
  ListVaultMarketPredictionOrdersItemToJSON,
} from './ListVaultMarketPredictionOrdersItem.ts';
import {
  Pagination,
  PaginationFromJSON,
  PaginationFromJSONTyped,
  PaginationToJSON,
} from '../common/Pagination.ts';

/**
 * The canonical collection envelope. The array is ALWAYS under `data`, never under the noun — so one accessor works for every list endpoint.
 */
export interface ListVaultMarketPredictionOrdersResponse {
  /**
   * The rows.
   */
  data: Array<ListVaultMarketPredictionOrdersItem>;
  pagination?: Pagination;
  /**
   * Endpoint-specific extras that are NOT pagination — e.g. `pendingCents`, `basis`. Omitted when empty.
   */
  meta?: { [key: string]: object; };
}

export function ListVaultMarketPredictionOrdersResponseFromJSON(json: any): ListVaultMarketPredictionOrdersResponse {
  return ListVaultMarketPredictionOrdersResponseFromJSONTyped(json, false);
}

export function ListVaultMarketPredictionOrdersResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListVaultMarketPredictionOrdersResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'data': ((json['data'] as Array<any>).map(ListVaultMarketPredictionOrdersItemFromJSON)),
    'pagination': !exists(json, 'pagination') ? undefined : PaginationFromJSON(json['pagination']),
    'meta': !exists(json, 'meta') ? undefined : json['meta'],
  };
}

export function ListVaultMarketPredictionOrdersResponseToJSON(value?: ListVaultMarketPredictionOrdersResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'data': ((value.data as Array<any>).map(ListVaultMarketPredictionOrdersItemToJSON)),
    'pagination': PaginationToJSON(value.pagination),
    'meta': value.meta,
  };
}

