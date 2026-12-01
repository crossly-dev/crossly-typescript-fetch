import { exists, mapValues } from '../../runtime.ts';
import {
  ListBuyerVaultMarketShareBasketsItem,
  ListBuyerVaultMarketShareBasketsItemFromJSON,
  ListBuyerVaultMarketShareBasketsItemFromJSONTyped,
  ListBuyerVaultMarketShareBasketsItemToJSON,
} from './ListBuyerVaultMarketShareBasketsItem.ts';
import {
  Pagination,
  PaginationFromJSON,
  PaginationFromJSONTyped,
  PaginationToJSON,
} from '../common/Pagination.ts';

/**
 * The canonical collection envelope. The array is ALWAYS under `data`, never under the noun — so one accessor works for every list endpoint.
 */
export interface ListBuyerVaultMarketShareBasketsResponse {
  /**
   * The rows.
   */
  data: Array<ListBuyerVaultMarketShareBasketsItem>;
  pagination?: Pagination;
  /**
   * Endpoint-specific extras that are NOT pagination — e.g. `pendingCents`, `basis`. Omitted when empty.
   */
  meta?: { [key: string]: object; };
}

export function ListBuyerVaultMarketShareBasketsResponseFromJSON(json: any): ListBuyerVaultMarketShareBasketsResponse {
  return ListBuyerVaultMarketShareBasketsResponseFromJSONTyped(json, false);
}

export function ListBuyerVaultMarketShareBasketsResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListBuyerVaultMarketShareBasketsResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'data': ((json['data'] as Array<any>).map(ListBuyerVaultMarketShareBasketsItemFromJSON)),
    'pagination': !exists(json, 'pagination') ? undefined : PaginationFromJSON(json['pagination']),
    'meta': !exists(json, 'meta') ? undefined : json['meta'],
  };
}

export function ListBuyerVaultMarketShareBasketsResponseToJSON(value?: ListBuyerVaultMarketShareBasketsResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'data': ((value.data as Array<any>).map(ListBuyerVaultMarketShareBasketsItemToJSON)),
    'pagination': PaginationToJSON(value.pagination),
    'meta': value.meta,
  };
}

