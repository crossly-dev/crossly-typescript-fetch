import { exists, mapValues } from '../../runtime.ts';
import {
  ListVaultMarketShareOrdersItem,
  ListVaultMarketShareOrdersItemFromJSON,
  ListVaultMarketShareOrdersItemFromJSONTyped,
  ListVaultMarketShareOrdersItemToJSON,
} from './ListVaultMarketShareOrdersItem.ts';
import {
  Pagination,
  PaginationFromJSON,
  PaginationFromJSONTyped,
  PaginationToJSON,
} from '../common/Pagination.ts';

/**
 * The canonical collection envelope. The array is ALWAYS under `data`, never under the noun — so one accessor works for every list endpoint.
 */
export interface ListVaultMarketShareOrdersResponse {
  /**
   * The rows.
   */
  data: Array<ListVaultMarketShareOrdersItem>;
  pagination?: Pagination;
  /**
   * Endpoint-specific extras that are NOT pagination — e.g. `pendingCents`, `basis`. Omitted when empty.
   */
  meta?: { [key: string]: object; };
}

export function ListVaultMarketShareOrdersResponseFromJSON(json: any): ListVaultMarketShareOrdersResponse {
  return ListVaultMarketShareOrdersResponseFromJSONTyped(json, false);
}

export function ListVaultMarketShareOrdersResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListVaultMarketShareOrdersResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'data': ((json['data'] as Array<any>).map(ListVaultMarketShareOrdersItemFromJSON)),
    'pagination': !exists(json, 'pagination') ? undefined : PaginationFromJSON(json['pagination']),
    'meta': !exists(json, 'meta') ? undefined : json['meta'],
  };
}

export function ListVaultMarketShareOrdersResponseToJSON(value?: ListVaultMarketShareOrdersResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'data': ((value.data as Array<any>).map(ListVaultMarketShareOrdersItemToJSON)),
    'pagination': PaginationToJSON(value.pagination),
    'meta': value.meta,
  };
}

