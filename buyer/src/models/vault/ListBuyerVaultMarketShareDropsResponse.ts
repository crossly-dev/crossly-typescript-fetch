import { exists, mapValues } from '../../runtime.ts';
import {
  ListBuyerVaultMarketShareDropsItem,
  ListBuyerVaultMarketShareDropsItemFromJSON,
  ListBuyerVaultMarketShareDropsItemFromJSONTyped,
  ListBuyerVaultMarketShareDropsItemToJSON,
} from './ListBuyerVaultMarketShareDropsItem.ts';
import {
  Pagination,
  PaginationFromJSON,
  PaginationFromJSONTyped,
  PaginationToJSON,
} from '../common/Pagination.ts';

/**
 * The canonical collection envelope. The array is ALWAYS under `data`, never under the noun — so one accessor works for every list endpoint.
 */
export interface ListBuyerVaultMarketShareDropsResponse {
  /**
   * The rows.
   */
  data: Array<ListBuyerVaultMarketShareDropsItem>;
  pagination?: Pagination;
  /**
   * Endpoint-specific extras that are NOT pagination — e.g. `pendingCents`, `basis`. Omitted when empty.
   */
  meta?: { [key: string]: object; };
}

export function ListBuyerVaultMarketShareDropsResponseFromJSON(json: any): ListBuyerVaultMarketShareDropsResponse {
  return ListBuyerVaultMarketShareDropsResponseFromJSONTyped(json, false);
}

export function ListBuyerVaultMarketShareDropsResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListBuyerVaultMarketShareDropsResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'data': ((json['data'] as Array<any>).map(ListBuyerVaultMarketShareDropsItemFromJSON)),
    'pagination': !exists(json, 'pagination') ? undefined : PaginationFromJSON(json['pagination']),
    'meta': !exists(json, 'meta') ? undefined : json['meta'],
  };
}

export function ListBuyerVaultMarketShareDropsResponseToJSON(value?: ListBuyerVaultMarketShareDropsResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'data': ((value.data as Array<any>).map(ListBuyerVaultMarketShareDropsItemToJSON)),
    'pagination': PaginationToJSON(value.pagination),
    'meta': value.meta,
  };
}

