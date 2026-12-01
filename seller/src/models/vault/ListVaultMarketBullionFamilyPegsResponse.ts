import { exists, mapValues } from '../../runtime.ts';
import {
  ListVaultMarketBullionFamilyPegsItem,
  ListVaultMarketBullionFamilyPegsItemFromJSON,
  ListVaultMarketBullionFamilyPegsItemFromJSONTyped,
  ListVaultMarketBullionFamilyPegsItemToJSON,
} from './ListVaultMarketBullionFamilyPegsItem.ts';
import {
  Pagination,
  PaginationFromJSON,
  PaginationFromJSONTyped,
  PaginationToJSON,
} from '../common/Pagination.ts';

/**
 * The canonical collection envelope. The array is ALWAYS under `data`, never under the noun — so one accessor works for every list endpoint.
 */
export interface ListVaultMarketBullionFamilyPegsResponse {
  /**
   * The rows.
   */
  data: Array<ListVaultMarketBullionFamilyPegsItem>;
  pagination?: Pagination;
  /**
   * Endpoint-specific extras that are NOT pagination — e.g. `pendingCents`, `basis`. Omitted when empty.
   */
  meta?: { [key: string]: object; };
}

export function ListVaultMarketBullionFamilyPegsResponseFromJSON(json: any): ListVaultMarketBullionFamilyPegsResponse {
  return ListVaultMarketBullionFamilyPegsResponseFromJSONTyped(json, false);
}

export function ListVaultMarketBullionFamilyPegsResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListVaultMarketBullionFamilyPegsResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'data': ((json['data'] as Array<any>).map(ListVaultMarketBullionFamilyPegsItemFromJSON)),
    'pagination': !exists(json, 'pagination') ? undefined : PaginationFromJSON(json['pagination']),
    'meta': !exists(json, 'meta') ? undefined : json['meta'],
  };
}

export function ListVaultMarketBullionFamilyPegsResponseToJSON(value?: ListVaultMarketBullionFamilyPegsResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'data': ((value.data as Array<any>).map(ListVaultMarketBullionFamilyPegsItemToJSON)),
    'pagination': PaginationToJSON(value.pagination),
    'meta': value.meta,
  };
}

