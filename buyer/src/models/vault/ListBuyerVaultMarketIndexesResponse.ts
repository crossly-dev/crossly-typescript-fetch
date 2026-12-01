import { exists, mapValues } from '../../runtime.ts';
import {
  ListBuyerVaultMarketIndexesItem,
  ListBuyerVaultMarketIndexesItemFromJSON,
  ListBuyerVaultMarketIndexesItemFromJSONTyped,
  ListBuyerVaultMarketIndexesItemToJSON,
} from './ListBuyerVaultMarketIndexesItem.ts';
import {
  Pagination,
  PaginationFromJSON,
  PaginationFromJSONTyped,
  PaginationToJSON,
} from '../common/Pagination.ts';

/**
 * The canonical collection envelope. The array is ALWAYS under `data`, never under the noun — so one accessor works for every list endpoint.
 */
export interface ListBuyerVaultMarketIndexesResponse {
  /**
   * The rows.
   */
  data: Array<ListBuyerVaultMarketIndexesItem>;
  pagination?: Pagination;
  /**
   * Endpoint-specific extras that are NOT pagination — e.g. `pendingCents`, `basis`. Omitted when empty.
   */
  meta?: { [key: string]: object; };
}

export function ListBuyerVaultMarketIndexesResponseFromJSON(json: any): ListBuyerVaultMarketIndexesResponse {
  return ListBuyerVaultMarketIndexesResponseFromJSONTyped(json, false);
}

export function ListBuyerVaultMarketIndexesResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListBuyerVaultMarketIndexesResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'data': ((json['data'] as Array<any>).map(ListBuyerVaultMarketIndexesItemFromJSON)),
    'pagination': !exists(json, 'pagination') ? undefined : PaginationFromJSON(json['pagination']),
    'meta': !exists(json, 'meta') ? undefined : json['meta'],
  };
}

export function ListBuyerVaultMarketIndexesResponseToJSON(value?: ListBuyerVaultMarketIndexesResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'data': ((value.data as Array<any>).map(ListBuyerVaultMarketIndexesItemToJSON)),
    'pagination': PaginationToJSON(value.pagination),
    'meta': value.meta,
  };
}

