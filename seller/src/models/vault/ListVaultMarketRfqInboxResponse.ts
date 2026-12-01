import { exists, mapValues } from '../../runtime.ts';
import {
  ListVaultMarketRfqInboxItem,
  ListVaultMarketRfqInboxItemFromJSON,
  ListVaultMarketRfqInboxItemFromJSONTyped,
  ListVaultMarketRfqInboxItemToJSON,
} from './ListVaultMarketRfqInboxItem.ts';
import {
  Pagination,
  PaginationFromJSON,
  PaginationFromJSONTyped,
  PaginationToJSON,
} from '../common/Pagination.ts';

/**
 * The canonical collection envelope. The array is ALWAYS under `data`, never under the noun — so one accessor works for every list endpoint.
 */
export interface ListVaultMarketRfqInboxResponse {
  /**
   * The rows.
   */
  data: Array<ListVaultMarketRfqInboxItem>;
  pagination?: Pagination;
  /**
   * Endpoint-specific extras that are NOT pagination — e.g. `pendingCents`, `basis`. Omitted when empty.
   */
  meta?: { [key: string]: object; };
}

export function ListVaultMarketRfqInboxResponseFromJSON(json: any): ListVaultMarketRfqInboxResponse {
  return ListVaultMarketRfqInboxResponseFromJSONTyped(json, false);
}

export function ListVaultMarketRfqInboxResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListVaultMarketRfqInboxResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'data': ((json['data'] as Array<any>).map(ListVaultMarketRfqInboxItemFromJSON)),
    'pagination': !exists(json, 'pagination') ? undefined : PaginationFromJSON(json['pagination']),
    'meta': !exists(json, 'meta') ? undefined : json['meta'],
  };
}

export function ListVaultMarketRfqInboxResponseToJSON(value?: ListVaultMarketRfqInboxResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'data': ((value.data as Array<any>).map(ListVaultMarketRfqInboxItemToJSON)),
    'pagination': PaginationToJSON(value.pagination),
    'meta': value.meta,
  };
}

