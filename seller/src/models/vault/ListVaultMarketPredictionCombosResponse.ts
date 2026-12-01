import { exists, mapValues } from '../../runtime.ts';
import {
  ListVaultMarketPredictionCombosItem,
  ListVaultMarketPredictionCombosItemFromJSON,
  ListVaultMarketPredictionCombosItemFromJSONTyped,
  ListVaultMarketPredictionCombosItemToJSON,
} from './ListVaultMarketPredictionCombosItem.ts';
import {
  Pagination,
  PaginationFromJSON,
  PaginationFromJSONTyped,
  PaginationToJSON,
} from '../common/Pagination.ts';

/**
 * The canonical collection envelope. The array is ALWAYS under `data`, never under the noun — so one accessor works for every list endpoint.
 */
export interface ListVaultMarketPredictionCombosResponse {
  /**
   * The rows.
   */
  data: Array<ListVaultMarketPredictionCombosItem>;
  pagination?: Pagination;
  /**
   * Endpoint-specific extras that are NOT pagination — e.g. `pendingCents`, `basis`. Omitted when empty.
   */
  meta?: { [key: string]: object; };
}

export function ListVaultMarketPredictionCombosResponseFromJSON(json: any): ListVaultMarketPredictionCombosResponse {
  return ListVaultMarketPredictionCombosResponseFromJSONTyped(json, false);
}

export function ListVaultMarketPredictionCombosResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListVaultMarketPredictionCombosResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'data': ((json['data'] as Array<any>).map(ListVaultMarketPredictionCombosItemFromJSON)),
    'pagination': !exists(json, 'pagination') ? undefined : PaginationFromJSON(json['pagination']),
    'meta': !exists(json, 'meta') ? undefined : json['meta'],
  };
}

export function ListVaultMarketPredictionCombosResponseToJSON(value?: ListVaultMarketPredictionCombosResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'data': ((value.data as Array<any>).map(ListVaultMarketPredictionCombosItemToJSON)),
    'pagination': PaginationToJSON(value.pagination),
    'meta': value.meta,
  };
}

