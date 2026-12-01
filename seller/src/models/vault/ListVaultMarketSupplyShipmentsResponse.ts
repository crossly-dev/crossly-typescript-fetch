import { exists, mapValues } from '../../runtime.ts';
import {
  ListVaultMarketSupplyShipmentsItem,
  ListVaultMarketSupplyShipmentsItemFromJSON,
  ListVaultMarketSupplyShipmentsItemFromJSONTyped,
  ListVaultMarketSupplyShipmentsItemToJSON,
} from './ListVaultMarketSupplyShipmentsItem.ts';
import {
  Pagination,
  PaginationFromJSON,
  PaginationFromJSONTyped,
  PaginationToJSON,
} from '../common/Pagination.ts';

/**
 * The canonical collection envelope. The array is ALWAYS under `data`, never under the noun — so one accessor works for every list endpoint.
 */
export interface ListVaultMarketSupplyShipmentsResponse {
  /**
   * The rows.
   */
  data: Array<ListVaultMarketSupplyShipmentsItem>;
  pagination?: Pagination;
  /**
   * Endpoint-specific extras that are NOT pagination — e.g. `pendingCents`, `basis`. Omitted when empty.
   */
  meta?: { [key: string]: object; };
}

export function ListVaultMarketSupplyShipmentsResponseFromJSON(json: any): ListVaultMarketSupplyShipmentsResponse {
  return ListVaultMarketSupplyShipmentsResponseFromJSONTyped(json, false);
}

export function ListVaultMarketSupplyShipmentsResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListVaultMarketSupplyShipmentsResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'data': ((json['data'] as Array<any>).map(ListVaultMarketSupplyShipmentsItemFromJSON)),
    'pagination': !exists(json, 'pagination') ? undefined : PaginationFromJSON(json['pagination']),
    'meta': !exists(json, 'meta') ? undefined : json['meta'],
  };
}

export function ListVaultMarketSupplyShipmentsResponseToJSON(value?: ListVaultMarketSupplyShipmentsResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'data': ((value.data as Array<any>).map(ListVaultMarketSupplyShipmentsItemToJSON)),
    'pagination': PaginationToJSON(value.pagination),
    'meta': value.meta,
  };
}

