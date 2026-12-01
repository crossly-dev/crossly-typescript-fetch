import { exists, mapValues } from '../../runtime.ts';
import {
  ListVaultMarketP2pOffersItem,
  ListVaultMarketP2pOffersItemFromJSON,
  ListVaultMarketP2pOffersItemFromJSONTyped,
  ListVaultMarketP2pOffersItemToJSON,
} from './ListVaultMarketP2pOffersItem.ts';
import {
  Pagination,
  PaginationFromJSON,
  PaginationFromJSONTyped,
  PaginationToJSON,
} from '../common/Pagination.ts';

/**
 * The canonical collection envelope. The array is ALWAYS under `data`, never under the noun — so one accessor works for every list endpoint.
 */
export interface ListVaultMarketP2pOffersResponse {
  /**
   * The rows.
   */
  data: Array<ListVaultMarketP2pOffersItem>;
  pagination?: Pagination;
  /**
   * Endpoint-specific extras that are NOT pagination — e.g. `pendingCents`, `basis`. Omitted when empty.
   */
  meta?: { [key: string]: object; };
}

export function ListVaultMarketP2pOffersResponseFromJSON(json: any): ListVaultMarketP2pOffersResponse {
  return ListVaultMarketP2pOffersResponseFromJSONTyped(json, false);
}

export function ListVaultMarketP2pOffersResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListVaultMarketP2pOffersResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'data': ((json['data'] as Array<any>).map(ListVaultMarketP2pOffersItemFromJSON)),
    'pagination': !exists(json, 'pagination') ? undefined : PaginationFromJSON(json['pagination']),
    'meta': !exists(json, 'meta') ? undefined : json['meta'],
  };
}

export function ListVaultMarketP2pOffersResponseToJSON(value?: ListVaultMarketP2pOffersResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'data': ((value.data as Array<any>).map(ListVaultMarketP2pOffersItemToJSON)),
    'pagination': PaginationToJSON(value.pagination),
    'meta': value.meta,
  };
}

