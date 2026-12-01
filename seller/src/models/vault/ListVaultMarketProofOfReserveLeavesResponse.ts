import { exists, mapValues } from '../../runtime.ts';
import {
  ListVaultMarketProofOfReserveLeavesItem,
  ListVaultMarketProofOfReserveLeavesItemFromJSON,
  ListVaultMarketProofOfReserveLeavesItemFromJSONTyped,
  ListVaultMarketProofOfReserveLeavesItemToJSON,
} from './ListVaultMarketProofOfReserveLeavesItem.ts';
import {
  Pagination,
  PaginationFromJSON,
  PaginationFromJSONTyped,
  PaginationToJSON,
} from '../common/Pagination.ts';

/**
 * The canonical collection envelope. The array is ALWAYS under `data`, never under the noun — so one accessor works for every list endpoint.
 */
export interface ListVaultMarketProofOfReserveLeavesResponse {
  /**
   * The rows.
   */
  data: Array<ListVaultMarketProofOfReserveLeavesItem>;
  pagination?: Pagination;
  /**
   * Endpoint-specific extras that are NOT pagination — e.g. `pendingCents`, `basis`. Omitted when empty.
   */
  meta?: { [key: string]: object; };
}

export function ListVaultMarketProofOfReserveLeavesResponseFromJSON(json: any): ListVaultMarketProofOfReserveLeavesResponse {
  return ListVaultMarketProofOfReserveLeavesResponseFromJSONTyped(json, false);
}

export function ListVaultMarketProofOfReserveLeavesResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListVaultMarketProofOfReserveLeavesResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'data': ((json['data'] as Array<any>).map(ListVaultMarketProofOfReserveLeavesItemFromJSON)),
    'pagination': !exists(json, 'pagination') ? undefined : PaginationFromJSON(json['pagination']),
    'meta': !exists(json, 'meta') ? undefined : json['meta'],
  };
}

export function ListVaultMarketProofOfReserveLeavesResponseToJSON(value?: ListVaultMarketProofOfReserveLeavesResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'data': ((value.data as Array<any>).map(ListVaultMarketProofOfReserveLeavesItemToJSON)),
    'pagination': PaginationToJSON(value.pagination),
    'meta': value.meta,
  };
}

