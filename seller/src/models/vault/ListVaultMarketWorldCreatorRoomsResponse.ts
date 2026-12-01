import { exists, mapValues } from '../../runtime.ts';
import {
  ListVaultMarketWorldCreatorRoomsItem,
  ListVaultMarketWorldCreatorRoomsItemFromJSON,
  ListVaultMarketWorldCreatorRoomsItemFromJSONTyped,
  ListVaultMarketWorldCreatorRoomsItemToJSON,
} from './ListVaultMarketWorldCreatorRoomsItem.ts';
import {
  Pagination,
  PaginationFromJSON,
  PaginationFromJSONTyped,
  PaginationToJSON,
} from '../common/Pagination.ts';

/**
 * The canonical collection envelope. The array is ALWAYS under `data`, never under the noun — so one accessor works for every list endpoint.
 */
export interface ListVaultMarketWorldCreatorRoomsResponse {
  /**
   * The rows.
   */
  data: Array<ListVaultMarketWorldCreatorRoomsItem>;
  pagination?: Pagination;
  /**
   * Endpoint-specific extras that are NOT pagination — e.g. `pendingCents`, `basis`. Omitted when empty.
   */
  meta?: { [key: string]: object; };
}

export function ListVaultMarketWorldCreatorRoomsResponseFromJSON(json: any): ListVaultMarketWorldCreatorRoomsResponse {
  return ListVaultMarketWorldCreatorRoomsResponseFromJSONTyped(json, false);
}

export function ListVaultMarketWorldCreatorRoomsResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListVaultMarketWorldCreatorRoomsResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'data': ((json['data'] as Array<any>).map(ListVaultMarketWorldCreatorRoomsItemFromJSON)),
    'pagination': !exists(json, 'pagination') ? undefined : PaginationFromJSON(json['pagination']),
    'meta': !exists(json, 'meta') ? undefined : json['meta'],
  };
}

export function ListVaultMarketWorldCreatorRoomsResponseToJSON(value?: ListVaultMarketWorldCreatorRoomsResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'data': ((value.data as Array<any>).map(ListVaultMarketWorldCreatorRoomsItemToJSON)),
    'pagination': PaginationToJSON(value.pagination),
    'meta': value.meta,
  };
}

