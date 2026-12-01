import { exists, mapValues } from '../../runtime.ts';
import {
  ListVaultMarketShareGiftsItem,
  ListVaultMarketShareGiftsItemFromJSON,
  ListVaultMarketShareGiftsItemFromJSONTyped,
  ListVaultMarketShareGiftsItemToJSON,
} from './ListVaultMarketShareGiftsItem.ts';
import {
  Pagination,
  PaginationFromJSON,
  PaginationFromJSONTyped,
  PaginationToJSON,
} from '../common/Pagination.ts';

/**
 * The canonical collection envelope. The array is ALWAYS under `data`, never under the noun — so one accessor works for every list endpoint.
 */
export interface ListVaultMarketShareGiftsResponse {
  /**
   * The rows.
   */
  data: Array<ListVaultMarketShareGiftsItem>;
  pagination?: Pagination;
  /**
   * Endpoint-specific extras that are NOT pagination — e.g. `pendingCents`, `basis`. Omitted when empty.
   */
  meta?: { [key: string]: object; };
}

export function ListVaultMarketShareGiftsResponseFromJSON(json: any): ListVaultMarketShareGiftsResponse {
  return ListVaultMarketShareGiftsResponseFromJSONTyped(json, false);
}

export function ListVaultMarketShareGiftsResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListVaultMarketShareGiftsResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'data': ((json['data'] as Array<any>).map(ListVaultMarketShareGiftsItemFromJSON)),
    'pagination': !exists(json, 'pagination') ? undefined : PaginationFromJSON(json['pagination']),
    'meta': !exists(json, 'meta') ? undefined : json['meta'],
  };
}

export function ListVaultMarketShareGiftsResponseToJSON(value?: ListVaultMarketShareGiftsResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'data': ((value.data as Array<any>).map(ListVaultMarketShareGiftsItemToJSON)),
    'pagination': PaginationToJSON(value.pagination),
    'meta': value.meta,
  };
}

