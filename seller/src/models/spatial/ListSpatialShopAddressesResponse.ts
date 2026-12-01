import { exists, mapValues } from '../../runtime.ts';
import {
  ListSpatialShopAddressesItem,
  ListSpatialShopAddressesItemFromJSON,
  ListSpatialShopAddressesItemFromJSONTyped,
  ListSpatialShopAddressesItemToJSON,
} from './ListSpatialShopAddressesItem.ts';
import {
  Pagination,
  PaginationFromJSON,
  PaginationFromJSONTyped,
  PaginationToJSON,
} from '../common/Pagination.ts';

/**
 * The canonical collection envelope. The array is ALWAYS under `data`, never under the noun — so one accessor works for every list endpoint.
 */
export interface ListSpatialShopAddressesResponse {
  /**
   * The rows.
   */
  data: Array<ListSpatialShopAddressesItem>;
  pagination?: Pagination;
  /**
   * Endpoint-specific extras that are NOT pagination — e.g. `pendingCents`, `basis`. Omitted when empty.
   */
  meta?: { [key: string]: object; };
}

export function ListSpatialShopAddressesResponseFromJSON(json: any): ListSpatialShopAddressesResponse {
  return ListSpatialShopAddressesResponseFromJSONTyped(json, false);
}

export function ListSpatialShopAddressesResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListSpatialShopAddressesResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'data': ((json['data'] as Array<any>).map(ListSpatialShopAddressesItemFromJSON)),
    'pagination': !exists(json, 'pagination') ? undefined : PaginationFromJSON(json['pagination']),
    'meta': !exists(json, 'meta') ? undefined : json['meta'],
  };
}

export function ListSpatialShopAddressesResponseToJSON(value?: ListSpatialShopAddressesResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'data': ((value.data as Array<any>).map(ListSpatialShopAddressesItemToJSON)),
    'pagination': PaginationToJSON(value.pagination),
    'meta': value.meta,
  };
}

