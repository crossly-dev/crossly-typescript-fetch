import { exists, mapValues } from '../../runtime.ts';
import {
  ListVaultReceiptTokenWalletsItem,
  ListVaultReceiptTokenWalletsItemFromJSON,
  ListVaultReceiptTokenWalletsItemFromJSONTyped,
  ListVaultReceiptTokenWalletsItemToJSON,
} from './ListVaultReceiptTokenWalletsItem.ts';
import {
  Pagination,
  PaginationFromJSON,
  PaginationFromJSONTyped,
  PaginationToJSON,
} from '../common/Pagination.ts';

/**
 * The canonical collection envelope. The array is ALWAYS under `data`, never under the noun — so one accessor works for every list endpoint.
 */
export interface ListVaultReceiptTokenWalletsResponse {
  /**
   * The rows.
   */
  data: Array<ListVaultReceiptTokenWalletsItem>;
  pagination?: Pagination;
  /**
   * Endpoint-specific extras that are NOT pagination — e.g. `pendingCents`, `basis`. Omitted when empty.
   */
  meta?: { [key: string]: object; };
}

export function ListVaultReceiptTokenWalletsResponseFromJSON(json: any): ListVaultReceiptTokenWalletsResponse {
  return ListVaultReceiptTokenWalletsResponseFromJSONTyped(json, false);
}

export function ListVaultReceiptTokenWalletsResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListVaultReceiptTokenWalletsResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'data': ((json['data'] as Array<any>).map(ListVaultReceiptTokenWalletsItemFromJSON)),
    'pagination': !exists(json, 'pagination') ? undefined : PaginationFromJSON(json['pagination']),
    'meta': !exists(json, 'meta') ? undefined : json['meta'],
  };
}

export function ListVaultReceiptTokenWalletsResponseToJSON(value?: ListVaultReceiptTokenWalletsResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'data': ((value.data as Array<any>).map(ListVaultReceiptTokenWalletsItemToJSON)),
    'pagination': PaginationToJSON(value.pagination),
    'meta': value.meta,
  };
}

