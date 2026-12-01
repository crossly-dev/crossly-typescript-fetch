import { exists, mapValues } from '../../runtime.ts';
import {
  ListVaultMarketProLinksItem,
  ListVaultMarketProLinksItemFromJSON,
  ListVaultMarketProLinksItemFromJSONTyped,
  ListVaultMarketProLinksItemToJSON,
} from './ListVaultMarketProLinksItem.ts';
import {
  Pagination,
  PaginationFromJSON,
  PaginationFromJSONTyped,
  PaginationToJSON,
} from '../common/Pagination.ts';

/**
 * The canonical collection envelope. The array is ALWAYS under `data`, never under the noun — so one accessor works for every list endpoint.
 */
export interface ListVaultMarketProLinksResponse {
  /**
   * The rows.
   */
  data: Array<ListVaultMarketProLinksItem>;
  pagination?: Pagination;
  /**
   * Endpoint-specific extras that are NOT pagination — e.g. `pendingCents`, `basis`. Omitted when empty.
   */
  meta?: { [key: string]: object; };
}

export function ListVaultMarketProLinksResponseFromJSON(json: any): ListVaultMarketProLinksResponse {
  return ListVaultMarketProLinksResponseFromJSONTyped(json, false);
}

export function ListVaultMarketProLinksResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListVaultMarketProLinksResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'data': ((json['data'] as Array<any>).map(ListVaultMarketProLinksItemFromJSON)),
    'pagination': !exists(json, 'pagination') ? undefined : PaginationFromJSON(json['pagination']),
    'meta': !exists(json, 'meta') ? undefined : json['meta'],
  };
}

export function ListVaultMarketProLinksResponseToJSON(value?: ListVaultMarketProLinksResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'data': ((value.data as Array<any>).map(ListVaultMarketProLinksItemToJSON)),
    'pagination': PaginationToJSON(value.pagination),
    'meta': value.meta,
  };
}

