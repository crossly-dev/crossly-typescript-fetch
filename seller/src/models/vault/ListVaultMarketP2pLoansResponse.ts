import { exists, mapValues } from '../../runtime.ts';
import {
  ListVaultMarketP2pLoansItem,
  ListVaultMarketP2pLoansItemFromJSON,
  ListVaultMarketP2pLoansItemFromJSONTyped,
  ListVaultMarketP2pLoansItemToJSON,
} from './ListVaultMarketP2pLoansItem.ts';
import {
  Pagination,
  PaginationFromJSON,
  PaginationFromJSONTyped,
  PaginationToJSON,
} from '../common/Pagination.ts';

/**
 * The canonical collection envelope. The array is ALWAYS under `data`, never under the noun — so one accessor works for every list endpoint.
 */
export interface ListVaultMarketP2pLoansResponse {
  /**
   * The rows.
   */
  data: Array<ListVaultMarketP2pLoansItem>;
  pagination?: Pagination;
  /**
   * Endpoint-specific extras that are NOT pagination — e.g. `pendingCents`, `basis`. Omitted when empty.
   */
  meta?: { [key: string]: object; };
}

export function ListVaultMarketP2pLoansResponseFromJSON(json: any): ListVaultMarketP2pLoansResponse {
  return ListVaultMarketP2pLoansResponseFromJSONTyped(json, false);
}

export function ListVaultMarketP2pLoansResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListVaultMarketP2pLoansResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'data': ((json['data'] as Array<any>).map(ListVaultMarketP2pLoansItemFromJSON)),
    'pagination': !exists(json, 'pagination') ? undefined : PaginationFromJSON(json['pagination']),
    'meta': !exists(json, 'meta') ? undefined : json['meta'],
  };
}

export function ListVaultMarketP2pLoansResponseToJSON(value?: ListVaultMarketP2pLoansResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'data': ((value.data as Array<any>).map(ListVaultMarketP2pLoansItemToJSON)),
    'pagination': PaginationToJSON(value.pagination),
    'meta': value.meta,
  };
}

