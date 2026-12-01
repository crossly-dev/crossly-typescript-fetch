import { exists, mapValues } from '../../runtime.ts';
import {
  ListVaultMarketShareDropsItem,
  ListVaultMarketShareDropsItemFromJSON,
  ListVaultMarketShareDropsItemFromJSONTyped,
  ListVaultMarketShareDropsItemToJSON,
} from './ListVaultMarketShareDropsItem.ts';
import {
  Pagination,
  PaginationFromJSON,
  PaginationFromJSONTyped,
  PaginationToJSON,
} from '../common/Pagination.ts';

/**
 * The canonical collection envelope. The array is ALWAYS under `data`, never under the noun — so one accessor works for every list endpoint.
 */
export interface ListVaultMarketShareDropsResponse {
  /**
   * The rows.
   */
  data: Array<ListVaultMarketShareDropsItem>;
  pagination?: Pagination;
  /**
   * Endpoint-specific extras that are NOT pagination — e.g. `pendingCents`, `basis`. Omitted when empty.
   */
  meta?: { [key: string]: object; };
}

export function ListVaultMarketShareDropsResponseFromJSON(json: any): ListVaultMarketShareDropsResponse {
  return ListVaultMarketShareDropsResponseFromJSONTyped(json, false);
}

export function ListVaultMarketShareDropsResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListVaultMarketShareDropsResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'data': ((json['data'] as Array<any>).map(ListVaultMarketShareDropsItemFromJSON)),
    'pagination': !exists(json, 'pagination') ? undefined : PaginationFromJSON(json['pagination']),
    'meta': !exists(json, 'meta') ? undefined : json['meta'],
  };
}

export function ListVaultMarketShareDropsResponseToJSON(value?: ListVaultMarketShareDropsResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'data': ((value.data as Array<any>).map(ListVaultMarketShareDropsItemToJSON)),
    'pagination': PaginationToJSON(value.pagination),
    'meta': value.meta,
  };
}

