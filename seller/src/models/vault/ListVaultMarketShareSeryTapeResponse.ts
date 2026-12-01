import { exists, mapValues } from '../../runtime.ts';
import {
  ListVaultMarketShareSeryTapeItem,
  ListVaultMarketShareSeryTapeItemFromJSON,
  ListVaultMarketShareSeryTapeItemFromJSONTyped,
  ListVaultMarketShareSeryTapeItemToJSON,
} from './ListVaultMarketShareSeryTapeItem.ts';
import {
  Pagination,
  PaginationFromJSON,
  PaginationFromJSONTyped,
  PaginationToJSON,
} from '../common/Pagination.ts';

/**
 * The canonical collection envelope. The array is ALWAYS under `data`, never under the noun — so one accessor works for every list endpoint.
 */
export interface ListVaultMarketShareSeryTapeResponse {
  /**
   * The rows.
   */
  data: Array<ListVaultMarketShareSeryTapeItem>;
  pagination?: Pagination;
  /**
   * Endpoint-specific extras that are NOT pagination — e.g. `pendingCents`, `basis`. Omitted when empty.
   */
  meta?: { [key: string]: object; };
}

export function ListVaultMarketShareSeryTapeResponseFromJSON(json: any): ListVaultMarketShareSeryTapeResponse {
  return ListVaultMarketShareSeryTapeResponseFromJSONTyped(json, false);
}

export function ListVaultMarketShareSeryTapeResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListVaultMarketShareSeryTapeResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'data': ((json['data'] as Array<any>).map(ListVaultMarketShareSeryTapeItemFromJSON)),
    'pagination': !exists(json, 'pagination') ? undefined : PaginationFromJSON(json['pagination']),
    'meta': !exists(json, 'meta') ? undefined : json['meta'],
  };
}

export function ListVaultMarketShareSeryTapeResponseToJSON(value?: ListVaultMarketShareSeryTapeResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'data': ((value.data as Array<any>).map(ListVaultMarketShareSeryTapeItemToJSON)),
    'pagination': PaginationToJSON(value.pagination),
    'meta': value.meta,
  };
}

