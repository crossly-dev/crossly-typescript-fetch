import { exists, mapValues } from '../../runtime.ts';
import {
  ListVaultMarketOptionOrdersItem,
  ListVaultMarketOptionOrdersItemFromJSON,
  ListVaultMarketOptionOrdersItemFromJSONTyped,
  ListVaultMarketOptionOrdersItemToJSON,
} from './ListVaultMarketOptionOrdersItem.ts';
import {
  Pagination,
  PaginationFromJSON,
  PaginationFromJSONTyped,
  PaginationToJSON,
} from '../common/Pagination.ts';

/**
 * The canonical collection envelope. The array is ALWAYS under `data`, never under the noun — so one accessor works for every list endpoint.
 */
export interface ListVaultMarketOptionOrdersResponse {
  /**
   * The rows.
   */
  data: Array<ListVaultMarketOptionOrdersItem>;
  pagination?: Pagination;
  /**
   * Endpoint-specific extras that are NOT pagination — e.g. `pendingCents`, `basis`. Omitted when empty.
   */
  meta?: { [key: string]: object; };
}

export function ListVaultMarketOptionOrdersResponseFromJSON(json: any): ListVaultMarketOptionOrdersResponse {
  return ListVaultMarketOptionOrdersResponseFromJSONTyped(json, false);
}

export function ListVaultMarketOptionOrdersResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListVaultMarketOptionOrdersResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'data': ((json['data'] as Array<any>).map(ListVaultMarketOptionOrdersItemFromJSON)),
    'pagination': !exists(json, 'pagination') ? undefined : PaginationFromJSON(json['pagination']),
    'meta': !exists(json, 'meta') ? undefined : json['meta'],
  };
}

export function ListVaultMarketOptionOrdersResponseToJSON(value?: ListVaultMarketOptionOrdersResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'data': ((value.data as Array<any>).map(ListVaultMarketOptionOrdersItemToJSON)),
    'pagination': PaginationToJSON(value.pagination),
    'meta': value.meta,
  };
}

