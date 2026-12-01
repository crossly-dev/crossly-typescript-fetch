import { exists, mapValues } from '../../runtime.ts';
import {
  ListVaultMarketProTapeItem,
  ListVaultMarketProTapeItemFromJSON,
  ListVaultMarketProTapeItemFromJSONTyped,
  ListVaultMarketProTapeItemToJSON,
} from './ListVaultMarketProTapeItem.ts';
import {
  Pagination,
  PaginationFromJSON,
  PaginationFromJSONTyped,
  PaginationToJSON,
} from '../common/Pagination.ts';

/**
 * The canonical collection envelope. The array is ALWAYS under `data`, never under the noun — so one accessor works for every list endpoint.
 */
export interface ListVaultMarketProTapeResponse {
  /**
   * The rows.
   */
  data: Array<ListVaultMarketProTapeItem>;
  pagination?: Pagination;
  /**
   * Endpoint-specific extras that are NOT pagination — e.g. `pendingCents`, `basis`. Omitted when empty.
   */
  meta?: { [key: string]: object; };
}

export function ListVaultMarketProTapeResponseFromJSON(json: any): ListVaultMarketProTapeResponse {
  return ListVaultMarketProTapeResponseFromJSONTyped(json, false);
}

export function ListVaultMarketProTapeResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListVaultMarketProTapeResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'data': ((json['data'] as Array<any>).map(ListVaultMarketProTapeItemFromJSON)),
    'pagination': !exists(json, 'pagination') ? undefined : PaginationFromJSON(json['pagination']),
    'meta': !exists(json, 'meta') ? undefined : json['meta'],
  };
}

export function ListVaultMarketProTapeResponseToJSON(value?: ListVaultMarketProTapeResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'data': ((value.data as Array<any>).map(ListVaultMarketProTapeItemToJSON)),
    'pagination': PaginationToJSON(value.pagination),
    'meta': value.meta,
  };
}

