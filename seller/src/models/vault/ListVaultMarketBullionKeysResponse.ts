import { exists, mapValues } from '../../runtime.ts';
import {
  ListVaultMarketBullionKeysItem,
  ListVaultMarketBullionKeysItemFromJSON,
  ListVaultMarketBullionKeysItemFromJSONTyped,
  ListVaultMarketBullionKeysItemToJSON,
} from './ListVaultMarketBullionKeysItem.ts';
import {
  Pagination,
  PaginationFromJSON,
  PaginationFromJSONTyped,
  PaginationToJSON,
} from '../common/Pagination.ts';

/**
 * The canonical collection envelope. The array is ALWAYS under `data`, never under the noun — so one accessor works for every list endpoint.
 */
export interface ListVaultMarketBullionKeysResponse {
  /**
   * The rows.
   */
  data: Array<ListVaultMarketBullionKeysItem>;
  pagination?: Pagination;
  /**
   * Endpoint-specific extras that are NOT pagination — e.g. `pendingCents`, `basis`. Omitted when empty.
   */
  meta?: { [key: string]: object; };
}

export function ListVaultMarketBullionKeysResponseFromJSON(json: any): ListVaultMarketBullionKeysResponse {
  return ListVaultMarketBullionKeysResponseFromJSONTyped(json, false);
}

export function ListVaultMarketBullionKeysResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListVaultMarketBullionKeysResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'data': ((json['data'] as Array<any>).map(ListVaultMarketBullionKeysItemFromJSON)),
    'pagination': !exists(json, 'pagination') ? undefined : PaginationFromJSON(json['pagination']),
    'meta': !exists(json, 'meta') ? undefined : json['meta'],
  };
}

export function ListVaultMarketBullionKeysResponseToJSON(value?: ListVaultMarketBullionKeysResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'data': ((value.data as Array<any>).map(ListVaultMarketBullionKeysItemToJSON)),
    'pagination': PaginationToJSON(value.pagination),
    'meta': value.meta,
  };
}

