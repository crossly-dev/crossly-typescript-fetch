import { exists, mapValues } from '../../runtime.ts';
import {
  ListVaultMarketConfirmationsItem,
  ListVaultMarketConfirmationsItemFromJSON,
  ListVaultMarketConfirmationsItemFromJSONTyped,
  ListVaultMarketConfirmationsItemToJSON,
} from './ListVaultMarketConfirmationsItem.ts';
import {
  Pagination,
  PaginationFromJSON,
  PaginationFromJSONTyped,
  PaginationToJSON,
} from '../common/Pagination.ts';

/**
 * The canonical collection envelope. The array is ALWAYS under `data`, never under the noun — so one accessor works for every list endpoint.
 */
export interface ListVaultMarketConfirmationsResponse {
  /**
   * The rows.
   */
  data: Array<ListVaultMarketConfirmationsItem>;
  pagination?: Pagination;
  /**
   * Endpoint-specific extras that are NOT pagination — e.g. `pendingCents`, `basis`. Omitted when empty.
   */
  meta?: { [key: string]: object; };
}

export function ListVaultMarketConfirmationsResponseFromJSON(json: any): ListVaultMarketConfirmationsResponse {
  return ListVaultMarketConfirmationsResponseFromJSONTyped(json, false);
}

export function ListVaultMarketConfirmationsResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListVaultMarketConfirmationsResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'data': ((json['data'] as Array<any>).map(ListVaultMarketConfirmationsItemFromJSON)),
    'pagination': !exists(json, 'pagination') ? undefined : PaginationFromJSON(json['pagination']),
    'meta': !exists(json, 'meta') ? undefined : json['meta'],
  };
}

export function ListVaultMarketConfirmationsResponseToJSON(value?: ListVaultMarketConfirmationsResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'data': ((value.data as Array<any>).map(ListVaultMarketConfirmationsItemToJSON)),
    'pagination': PaginationToJSON(value.pagination),
    'meta': value.meta,
  };
}

