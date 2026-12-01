import { exists, mapValues } from '../../runtime.ts';
import {
  ListVaultMarketIndexLicenceMineItem,
  ListVaultMarketIndexLicenceMineItemFromJSON,
  ListVaultMarketIndexLicenceMineItemFromJSONTyped,
  ListVaultMarketIndexLicenceMineItemToJSON,
} from './ListVaultMarketIndexLicenceMineItem.ts';
import {
  Pagination,
  PaginationFromJSON,
  PaginationFromJSONTyped,
  PaginationToJSON,
} from '../common/Pagination.ts';

/**
 * The canonical collection envelope. The array is ALWAYS under `data`, never under the noun — so one accessor works for every list endpoint.
 */
export interface ListVaultMarketIndexLicenceMineResponse {
  /**
   * The rows.
   */
  data: Array<ListVaultMarketIndexLicenceMineItem>;
  pagination?: Pagination;
  /**
   * Endpoint-specific extras that are NOT pagination — e.g. `pendingCents`, `basis`. Omitted when empty.
   */
  meta?: { [key: string]: object; };
}

export function ListVaultMarketIndexLicenceMineResponseFromJSON(json: any): ListVaultMarketIndexLicenceMineResponse {
  return ListVaultMarketIndexLicenceMineResponseFromJSONTyped(json, false);
}

export function ListVaultMarketIndexLicenceMineResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListVaultMarketIndexLicenceMineResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'data': ((json['data'] as Array<any>).map(ListVaultMarketIndexLicenceMineItemFromJSON)),
    'pagination': !exists(json, 'pagination') ? undefined : PaginationFromJSON(json['pagination']),
    'meta': !exists(json, 'meta') ? undefined : json['meta'],
  };
}

export function ListVaultMarketIndexLicenceMineResponseToJSON(value?: ListVaultMarketIndexLicenceMineResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'data': ((value.data as Array<any>).map(ListVaultMarketIndexLicenceMineItemToJSON)),
    'pagination': PaginationToJSON(value.pagination),
    'meta': value.meta,
  };
}

