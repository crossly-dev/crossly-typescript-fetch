import { exists, mapValues } from '../../runtime.ts';
import {
  ListVaultMarketHoldingSellSourcesItem,
  ListVaultMarketHoldingSellSourcesItemFromJSON,
  ListVaultMarketHoldingSellSourcesItemFromJSONTyped,
  ListVaultMarketHoldingSellSourcesItemToJSON,
} from './ListVaultMarketHoldingSellSourcesItem.ts';
import {
  Pagination,
  PaginationFromJSON,
  PaginationFromJSONTyped,
  PaginationToJSON,
} from '../common/Pagination.ts';

/**
 * The canonical collection envelope. The array is ALWAYS under `data`, never under the noun — so one accessor works for every list endpoint.
 */
export interface ListVaultMarketHoldingSellSourcesResponse {
  /**
   * The rows.
   */
  data: Array<ListVaultMarketHoldingSellSourcesItem>;
  pagination?: Pagination;
  /**
   * Endpoint-specific extras that are NOT pagination — e.g. `pendingCents`, `basis`. Omitted when empty.
   */
  meta?: { [key: string]: object; };
}

export function ListVaultMarketHoldingSellSourcesResponseFromJSON(json: any): ListVaultMarketHoldingSellSourcesResponse {
  return ListVaultMarketHoldingSellSourcesResponseFromJSONTyped(json, false);
}

export function ListVaultMarketHoldingSellSourcesResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListVaultMarketHoldingSellSourcesResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'data': ((json['data'] as Array<any>).map(ListVaultMarketHoldingSellSourcesItemFromJSON)),
    'pagination': !exists(json, 'pagination') ? undefined : PaginationFromJSON(json['pagination']),
    'meta': !exists(json, 'meta') ? undefined : json['meta'],
  };
}

export function ListVaultMarketHoldingSellSourcesResponseToJSON(value?: ListVaultMarketHoldingSellSourcesResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'data': ((value.data as Array<any>).map(ListVaultMarketHoldingSellSourcesItemToJSON)),
    'pagination': PaginationToJSON(value.pagination),
    'meta': value.meta,
  };
}

