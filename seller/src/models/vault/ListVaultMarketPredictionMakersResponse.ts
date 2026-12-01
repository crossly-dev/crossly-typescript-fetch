import { exists, mapValues } from '../../runtime.ts';
import {
  ListVaultMarketPredictionMakersItem,
  ListVaultMarketPredictionMakersItemFromJSON,
  ListVaultMarketPredictionMakersItemFromJSONTyped,
  ListVaultMarketPredictionMakersItemToJSON,
} from './ListVaultMarketPredictionMakersItem.ts';
import {
  Pagination,
  PaginationFromJSON,
  PaginationFromJSONTyped,
  PaginationToJSON,
} from '../common/Pagination.ts';

/**
 * The canonical collection envelope. The array is ALWAYS under `data`, never under the noun — so one accessor works for every list endpoint.
 */
export interface ListVaultMarketPredictionMakersResponse {
  /**
   * The rows.
   */
  data: Array<ListVaultMarketPredictionMakersItem>;
  pagination?: Pagination;
  /**
   * Endpoint-specific extras that are NOT pagination — e.g. `pendingCents`, `basis`. Omitted when empty.
   */
  meta?: { [key: string]: object; };
}

export function ListVaultMarketPredictionMakersResponseFromJSON(json: any): ListVaultMarketPredictionMakersResponse {
  return ListVaultMarketPredictionMakersResponseFromJSONTyped(json, false);
}

export function ListVaultMarketPredictionMakersResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListVaultMarketPredictionMakersResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'data': ((json['data'] as Array<any>).map(ListVaultMarketPredictionMakersItemFromJSON)),
    'pagination': !exists(json, 'pagination') ? undefined : PaginationFromJSON(json['pagination']),
    'meta': !exists(json, 'meta') ? undefined : json['meta'],
  };
}

export function ListVaultMarketPredictionMakersResponseToJSON(value?: ListVaultMarketPredictionMakersResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'data': ((value.data as Array<any>).map(ListVaultMarketPredictionMakersItemToJSON)),
    'pagination': PaginationToJSON(value.pagination),
    'meta': value.meta,
  };
}

