import { exists, mapValues } from '../../runtime.ts';
import {
  ListVaultMarketBlocksItem,
  ListVaultMarketBlocksItemFromJSON,
  ListVaultMarketBlocksItemFromJSONTyped,
  ListVaultMarketBlocksItemToJSON,
} from './ListVaultMarketBlocksItem.ts';
import {
  Pagination,
  PaginationFromJSON,
  PaginationFromJSONTyped,
  PaginationToJSON,
} from '../common/Pagination.ts';

/**
 * The canonical collection envelope. The array is ALWAYS under `data`, never under the noun — so one accessor works for every list endpoint.
 */
export interface ListVaultMarketBlocksResponse {
  /**
   * The rows.
   */
  data: Array<ListVaultMarketBlocksItem>;
  pagination?: Pagination;
  /**
   * Endpoint-specific extras that are NOT pagination — e.g. `pendingCents`, `basis`. Omitted when empty.
   */
  meta?: { [key: string]: object; };
}

export function ListVaultMarketBlocksResponseFromJSON(json: any): ListVaultMarketBlocksResponse {
  return ListVaultMarketBlocksResponseFromJSONTyped(json, false);
}

export function ListVaultMarketBlocksResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListVaultMarketBlocksResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'data': ((json['data'] as Array<any>).map(ListVaultMarketBlocksItemFromJSON)),
    'pagination': !exists(json, 'pagination') ? undefined : PaginationFromJSON(json['pagination']),
    'meta': !exists(json, 'meta') ? undefined : json['meta'],
  };
}

export function ListVaultMarketBlocksResponseToJSON(value?: ListVaultMarketBlocksResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'data': ((value.data as Array<any>).map(ListVaultMarketBlocksItemToJSON)),
    'pagination': PaginationToJSON(value.pagination),
    'meta': value.meta,
  };
}

