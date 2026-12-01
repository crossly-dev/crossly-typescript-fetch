import { exists, mapValues } from '../../runtime.ts';
import {
  ListVaultMarketPaperOrdersItem,
  ListVaultMarketPaperOrdersItemFromJSON,
  ListVaultMarketPaperOrdersItemFromJSONTyped,
  ListVaultMarketPaperOrdersItemToJSON,
} from './ListVaultMarketPaperOrdersItem.ts';
import {
  Pagination,
  PaginationFromJSON,
  PaginationFromJSONTyped,
  PaginationToJSON,
} from '../common/Pagination.ts';

/**
 * The canonical collection envelope. The array is ALWAYS under `data`, never under the noun — so one accessor works for every list endpoint.
 */
export interface ListVaultMarketPaperOrdersResponse {
  /**
   * The rows.
   */
  data: Array<ListVaultMarketPaperOrdersItem>;
  pagination?: Pagination;
  /**
   * Endpoint-specific extras that are NOT pagination — e.g. `pendingCents`, `basis`. Omitted when empty.
   */
  meta?: { [key: string]: object; };
}

export function ListVaultMarketPaperOrdersResponseFromJSON(json: any): ListVaultMarketPaperOrdersResponse {
  return ListVaultMarketPaperOrdersResponseFromJSONTyped(json, false);
}

export function ListVaultMarketPaperOrdersResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListVaultMarketPaperOrdersResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'data': ((json['data'] as Array<any>).map(ListVaultMarketPaperOrdersItemFromJSON)),
    'pagination': !exists(json, 'pagination') ? undefined : PaginationFromJSON(json['pagination']),
    'meta': !exists(json, 'meta') ? undefined : json['meta'],
  };
}

export function ListVaultMarketPaperOrdersResponseToJSON(value?: ListVaultMarketPaperOrdersResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'data': ((value.data as Array<any>).map(ListVaultMarketPaperOrdersItemToJSON)),
    'pagination': PaginationToJSON(value.pagination),
    'meta': value.meta,
  };
}

