import { exists, mapValues } from '../../runtime.ts';
import {
  ListVaultMarketEntityConversionsItem,
  ListVaultMarketEntityConversionsItemFromJSON,
  ListVaultMarketEntityConversionsItemFromJSONTyped,
  ListVaultMarketEntityConversionsItemToJSON,
} from './ListVaultMarketEntityConversionsItem.ts';
import {
  Pagination,
  PaginationFromJSON,
  PaginationFromJSONTyped,
  PaginationToJSON,
} from '../common/Pagination.ts';

/**
 * The canonical collection envelope. The array is ALWAYS under `data`, never under the noun — so one accessor works for every list endpoint.
 */
export interface ListVaultMarketEntityConversionsResponse {
  /**
   * The rows.
   */
  data: Array<ListVaultMarketEntityConversionsItem>;
  pagination?: Pagination;
  /**
   * Endpoint-specific extras that are NOT pagination — e.g. `pendingCents`, `basis`. Omitted when empty.
   */
  meta?: { [key: string]: object; };
}

export function ListVaultMarketEntityConversionsResponseFromJSON(json: any): ListVaultMarketEntityConversionsResponse {
  return ListVaultMarketEntityConversionsResponseFromJSONTyped(json, false);
}

export function ListVaultMarketEntityConversionsResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListVaultMarketEntityConversionsResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'data': ((json['data'] as Array<any>).map(ListVaultMarketEntityConversionsItemFromJSON)),
    'pagination': !exists(json, 'pagination') ? undefined : PaginationFromJSON(json['pagination']),
    'meta': !exists(json, 'meta') ? undefined : json['meta'],
  };
}

export function ListVaultMarketEntityConversionsResponseToJSON(value?: ListVaultMarketEntityConversionsResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'data': ((value.data as Array<any>).map(ListVaultMarketEntityConversionsItemToJSON)),
    'pagination': PaginationToJSON(value.pagination),
    'meta': value.meta,
  };
}

