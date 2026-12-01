import { exists, mapValues } from '../../runtime.ts';
import {
  ListVaultMarketPredictionForecastsItem,
  ListVaultMarketPredictionForecastsItemFromJSON,
  ListVaultMarketPredictionForecastsItemFromJSONTyped,
  ListVaultMarketPredictionForecastsItemToJSON,
} from './ListVaultMarketPredictionForecastsItem.ts';
import {
  Pagination,
  PaginationFromJSON,
  PaginationFromJSONTyped,
  PaginationToJSON,
} from '../common/Pagination.ts';

/**
 * The canonical collection envelope. The array is ALWAYS under `data`, never under the noun — so one accessor works for every list endpoint.
 */
export interface ListVaultMarketPredictionForecastsResponse {
  /**
   * The rows.
   */
  data: Array<ListVaultMarketPredictionForecastsItem>;
  pagination?: Pagination;
  /**
   * Endpoint-specific extras that are NOT pagination — e.g. `pendingCents`, `basis`. Omitted when empty.
   */
  meta?: { [key: string]: object; };
}

export function ListVaultMarketPredictionForecastsResponseFromJSON(json: any): ListVaultMarketPredictionForecastsResponse {
  return ListVaultMarketPredictionForecastsResponseFromJSONTyped(json, false);
}

export function ListVaultMarketPredictionForecastsResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListVaultMarketPredictionForecastsResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'data': ((json['data'] as Array<any>).map(ListVaultMarketPredictionForecastsItemFromJSON)),
    'pagination': !exists(json, 'pagination') ? undefined : PaginationFromJSON(json['pagination']),
    'meta': !exists(json, 'meta') ? undefined : json['meta'],
  };
}

export function ListVaultMarketPredictionForecastsResponseToJSON(value?: ListVaultMarketPredictionForecastsResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'data': ((value.data as Array<any>).map(ListVaultMarketPredictionForecastsItemToJSON)),
    'pagination': PaginationToJSON(value.pagination),
    'meta': value.meta,
  };
}

