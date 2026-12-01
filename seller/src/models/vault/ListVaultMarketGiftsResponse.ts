import { exists, mapValues } from '../../runtime.ts';
import {
  ListVaultMarketGiftsItem,
  ListVaultMarketGiftsItemFromJSON,
  ListVaultMarketGiftsItemFromJSONTyped,
  ListVaultMarketGiftsItemToJSON,
} from './ListVaultMarketGiftsItem.ts';
import {
  Pagination,
  PaginationFromJSON,
  PaginationFromJSONTyped,
  PaginationToJSON,
} from '../common/Pagination.ts';

/**
 * The canonical collection envelope. The array is ALWAYS under `data`, never under the noun — so one accessor works for every list endpoint.
 */
export interface ListVaultMarketGiftsResponse {
  /**
   * The rows.
   */
  data: Array<ListVaultMarketGiftsItem>;
  pagination?: Pagination;
  /**
   * Endpoint-specific extras that are NOT pagination — e.g. `pendingCents`, `basis`. Omitted when empty.
   */
  meta?: { [key: string]: object; };
}

export function ListVaultMarketGiftsResponseFromJSON(json: any): ListVaultMarketGiftsResponse {
  return ListVaultMarketGiftsResponseFromJSONTyped(json, false);
}

export function ListVaultMarketGiftsResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListVaultMarketGiftsResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'data': ((json['data'] as Array<any>).map(ListVaultMarketGiftsItemFromJSON)),
    'pagination': !exists(json, 'pagination') ? undefined : PaginationFromJSON(json['pagination']),
    'meta': !exists(json, 'meta') ? undefined : json['meta'],
  };
}

export function ListVaultMarketGiftsResponseToJSON(value?: ListVaultMarketGiftsResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'data': ((value.data as Array<any>).map(ListVaultMarketGiftsItemToJSON)),
    'pagination': PaginationToJSON(value.pagination),
    'meta': value.meta,
  };
}

