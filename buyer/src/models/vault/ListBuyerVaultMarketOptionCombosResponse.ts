import { exists, mapValues } from '../../runtime.ts';
import {
  ListBuyerVaultMarketOptionCombosItem,
  ListBuyerVaultMarketOptionCombosItemFromJSON,
  ListBuyerVaultMarketOptionCombosItemFromJSONTyped,
  ListBuyerVaultMarketOptionCombosItemToJSON,
} from './ListBuyerVaultMarketOptionCombosItem.ts';
import {
  Pagination,
  PaginationFromJSON,
  PaginationFromJSONTyped,
  PaginationToJSON,
} from '../common/Pagination.ts';

/**
 * The canonical collection envelope. The array is ALWAYS under `data`, never under the noun — so one accessor works for every list endpoint.
 */
export interface ListBuyerVaultMarketOptionCombosResponse {
  /**
   * The rows.
   */
  data: Array<ListBuyerVaultMarketOptionCombosItem>;
  pagination?: Pagination;
  /**
   * Endpoint-specific extras that are NOT pagination — e.g. `pendingCents`, `basis`. Omitted when empty.
   */
  meta?: { [key: string]: object; };
}

export function ListBuyerVaultMarketOptionCombosResponseFromJSON(json: any): ListBuyerVaultMarketOptionCombosResponse {
  return ListBuyerVaultMarketOptionCombosResponseFromJSONTyped(json, false);
}

export function ListBuyerVaultMarketOptionCombosResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListBuyerVaultMarketOptionCombosResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'data': ((json['data'] as Array<any>).map(ListBuyerVaultMarketOptionCombosItemFromJSON)),
    'pagination': !exists(json, 'pagination') ? undefined : PaginationFromJSON(json['pagination']),
    'meta': !exists(json, 'meta') ? undefined : json['meta'],
  };
}

export function ListBuyerVaultMarketOptionCombosResponseToJSON(value?: ListBuyerVaultMarketOptionCombosResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'data': ((value.data as Array<any>).map(ListBuyerVaultMarketOptionCombosItemToJSON)),
    'pagination': PaginationToJSON(value.pagination),
    'meta': value.meta,
  };
}

