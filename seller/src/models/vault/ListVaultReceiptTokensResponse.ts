import { exists, mapValues } from '../../runtime.ts';
import {
  ListVaultReceiptTokensItem,
  ListVaultReceiptTokensItemFromJSON,
  ListVaultReceiptTokensItemFromJSONTyped,
  ListVaultReceiptTokensItemToJSON,
} from './ListVaultReceiptTokensItem.ts';
import {
  Pagination,
  PaginationFromJSON,
  PaginationFromJSONTyped,
  PaginationToJSON,
} from '../common/Pagination.ts';

/**
 * The canonical collection envelope. The array is ALWAYS under `data`, never under the noun — so one accessor works for every list endpoint.
 */
export interface ListVaultReceiptTokensResponse {
  /**
   * The rows.
   */
  data: Array<ListVaultReceiptTokensItem>;
  pagination?: Pagination;
  /**
   * Endpoint-specific extras that are NOT pagination — e.g. `pendingCents`, `basis`. Omitted when empty.
   */
  meta?: { [key: string]: object; };
}

export function ListVaultReceiptTokensResponseFromJSON(json: any): ListVaultReceiptTokensResponse {
  return ListVaultReceiptTokensResponseFromJSONTyped(json, false);
}

export function ListVaultReceiptTokensResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListVaultReceiptTokensResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'data': ((json['data'] as Array<any>).map(ListVaultReceiptTokensItemFromJSON)),
    'pagination': !exists(json, 'pagination') ? undefined : PaginationFromJSON(json['pagination']),
    'meta': !exists(json, 'meta') ? undefined : json['meta'],
  };
}

export function ListVaultReceiptTokensResponseToJSON(value?: ListVaultReceiptTokensResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'data': ((value.data as Array<any>).map(ListVaultReceiptTokensItemToJSON)),
    'pagination': PaginationToJSON(value.pagination),
    'meta': value.meta,
  };
}

