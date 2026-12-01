import { exists, mapValues } from '../../runtime.ts';
import {
  ListVaultMarketPredictionComboRfqsItem,
  ListVaultMarketPredictionComboRfqsItemFromJSON,
  ListVaultMarketPredictionComboRfqsItemFromJSONTyped,
  ListVaultMarketPredictionComboRfqsItemToJSON,
} from './ListVaultMarketPredictionComboRfqsItem.ts';
import {
  Pagination,
  PaginationFromJSON,
  PaginationFromJSONTyped,
  PaginationToJSON,
} from '../common/Pagination.ts';

/**
 * The canonical collection envelope. The array is ALWAYS under `data`, never under the noun — so one accessor works for every list endpoint.
 */
export interface ListVaultMarketPredictionComboRfqsResponse {
  /**
   * The rows.
   */
  data: Array<ListVaultMarketPredictionComboRfqsItem>;
  pagination?: Pagination;
  /**
   * Endpoint-specific extras that are NOT pagination — e.g. `pendingCents`, `basis`. Omitted when empty.
   */
  meta?: { [key: string]: object; };
}

export function ListVaultMarketPredictionComboRfqsResponseFromJSON(json: any): ListVaultMarketPredictionComboRfqsResponse {
  return ListVaultMarketPredictionComboRfqsResponseFromJSONTyped(json, false);
}

export function ListVaultMarketPredictionComboRfqsResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListVaultMarketPredictionComboRfqsResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'data': ((json['data'] as Array<any>).map(ListVaultMarketPredictionComboRfqsItemFromJSON)),
    'pagination': !exists(json, 'pagination') ? undefined : PaginationFromJSON(json['pagination']),
    'meta': !exists(json, 'meta') ? undefined : json['meta'],
  };
}

export function ListVaultMarketPredictionComboRfqsResponseToJSON(value?: ListVaultMarketPredictionComboRfqsResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'data': ((value.data as Array<any>).map(ListVaultMarketPredictionComboRfqsItemToJSON)),
    'pagination': PaginationToJSON(value.pagination),
    'meta': value.meta,
  };
}

