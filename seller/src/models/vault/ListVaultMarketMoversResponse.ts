import { exists, mapValues } from '../../runtime.ts';
import {
  ListVaultMarketMoversItem,
  ListVaultMarketMoversItemFromJSON,
  ListVaultMarketMoversItemFromJSONTyped,
  ListVaultMarketMoversItemToJSON,
} from './ListVaultMarketMoversItem.ts';
import {
  Pagination,
  PaginationFromJSON,
  PaginationFromJSONTyped,
  PaginationToJSON,
} from '../common/Pagination.ts';

/**
 * The canonical collection envelope. The array is ALWAYS under `data`, never under the noun — so one accessor works for every list endpoint.
 */
export interface ListVaultMarketMoversResponse {
  /**
   * The rows.
   */
  data: Array<ListVaultMarketMoversItem>;
  pagination?: Pagination;
  /**
   * Endpoint-specific extras that are NOT pagination — e.g. `pendingCents`, `basis`. Omitted when empty.
   */
  meta?: { [key: string]: object; };
}

export function ListVaultMarketMoversResponseFromJSON(json: any): ListVaultMarketMoversResponse {
  return ListVaultMarketMoversResponseFromJSONTyped(json, false);
}

export function ListVaultMarketMoversResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListVaultMarketMoversResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'data': ((json['data'] as Array<any>).map(ListVaultMarketMoversItemFromJSON)),
    'pagination': !exists(json, 'pagination') ? undefined : PaginationFromJSON(json['pagination']),
    'meta': !exists(json, 'meta') ? undefined : json['meta'],
  };
}

export function ListVaultMarketMoversResponseToJSON(value?: ListVaultMarketMoversResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'data': ((value.data as Array<any>).map(ListVaultMarketMoversItemToJSON)),
    'pagination': PaginationToJSON(value.pagination),
    'meta': value.meta,
  };
}

