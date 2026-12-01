import { exists, mapValues } from '../../runtime.ts';
import {
  ListVaultMarketAgentWatchesItem,
  ListVaultMarketAgentWatchesItemFromJSON,
  ListVaultMarketAgentWatchesItemFromJSONTyped,
  ListVaultMarketAgentWatchesItemToJSON,
} from './ListVaultMarketAgentWatchesItem.ts';
import {
  Pagination,
  PaginationFromJSON,
  PaginationFromJSONTyped,
  PaginationToJSON,
} from '../common/Pagination.ts';

/**
 * The canonical collection envelope. The array is ALWAYS under `data`, never under the noun — so one accessor works for every list endpoint.
 */
export interface ListVaultMarketAgentWatchesResponse {
  /**
   * The rows.
   */
  data: Array<ListVaultMarketAgentWatchesItem>;
  pagination?: Pagination;
  /**
   * Endpoint-specific extras that are NOT pagination — e.g. `pendingCents`, `basis`. Omitted when empty.
   */
  meta?: { [key: string]: object; };
}

export function ListVaultMarketAgentWatchesResponseFromJSON(json: any): ListVaultMarketAgentWatchesResponse {
  return ListVaultMarketAgentWatchesResponseFromJSONTyped(json, false);
}

export function ListVaultMarketAgentWatchesResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListVaultMarketAgentWatchesResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'data': ((json['data'] as Array<any>).map(ListVaultMarketAgentWatchesItemFromJSON)),
    'pagination': !exists(json, 'pagination') ? undefined : PaginationFromJSON(json['pagination']),
    'meta': !exists(json, 'meta') ? undefined : json['meta'],
  };
}

export function ListVaultMarketAgentWatchesResponseToJSON(value?: ListVaultMarketAgentWatchesResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'data': ((value.data as Array<any>).map(ListVaultMarketAgentWatchesItemToJSON)),
    'pagination': PaginationToJSON(value.pagination),
    'meta': value.meta,
  };
}

