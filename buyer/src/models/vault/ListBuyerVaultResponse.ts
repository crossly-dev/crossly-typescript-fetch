import { exists, mapValues } from '../../runtime.ts';
import {
  ListBuyerVaultItem,
  ListBuyerVaultItemFromJSON,
  ListBuyerVaultItemFromJSONTyped,
  ListBuyerVaultItemToJSON,
} from './ListBuyerVaultItem.ts';
import {
  Pagination,
  PaginationFromJSON,
  PaginationFromJSONTyped,
  PaginationToJSON,
} from '../common/Pagination.ts';

/**
 * The canonical collection envelope. The array is ALWAYS under `data`, never under the noun — so one accessor works for every list endpoint.
 */
export interface ListBuyerVaultResponse {
  /**
   * The rows.
   */
  data: Array<ListBuyerVaultItem>;
  pagination?: Pagination;
  /**
   * Endpoint-specific extras that are NOT pagination — e.g. `pendingCents`, `basis`. Omitted when empty.
   */
  meta?: { [key: string]: object; };
}

export function ListBuyerVaultResponseFromJSON(json: any): ListBuyerVaultResponse {
  return ListBuyerVaultResponseFromJSONTyped(json, false);
}

export function ListBuyerVaultResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListBuyerVaultResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'data': ((json['data'] as Array<any>).map(ListBuyerVaultItemFromJSON)),
    'pagination': !exists(json, 'pagination') ? undefined : PaginationFromJSON(json['pagination']),
    'meta': !exists(json, 'meta') ? undefined : json['meta'],
  };
}

export function ListBuyerVaultResponseToJSON(value?: ListBuyerVaultResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'data': ((value.data as Array<any>).map(ListBuyerVaultItemToJSON)),
    'pagination': PaginationToJSON(value.pagination),
    'meta': value.meta,
  };
}

