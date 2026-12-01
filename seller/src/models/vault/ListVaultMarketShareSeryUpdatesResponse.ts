import { exists, mapValues } from '../../runtime.ts';
import {
  ListVaultMarketShareSeryUpdatesItem,
  ListVaultMarketShareSeryUpdatesItemFromJSON,
  ListVaultMarketShareSeryUpdatesItemFromJSONTyped,
  ListVaultMarketShareSeryUpdatesItemToJSON,
} from './ListVaultMarketShareSeryUpdatesItem.ts';
import {
  Pagination,
  PaginationFromJSON,
  PaginationFromJSONTyped,
  PaginationToJSON,
} from '../common/Pagination.ts';

/**
 * The canonical collection envelope. The array is ALWAYS under `data`, never under the noun — so one accessor works for every list endpoint.
 */
export interface ListVaultMarketShareSeryUpdatesResponse {
  /**
   * The rows.
   */
  data: Array<ListVaultMarketShareSeryUpdatesItem>;
  pagination?: Pagination;
  /**
   * Endpoint-specific extras that are NOT pagination — e.g. `pendingCents`, `basis`. Omitted when empty.
   */
  meta?: { [key: string]: object; };
}

export function ListVaultMarketShareSeryUpdatesResponseFromJSON(json: any): ListVaultMarketShareSeryUpdatesResponse {
  return ListVaultMarketShareSeryUpdatesResponseFromJSONTyped(json, false);
}

export function ListVaultMarketShareSeryUpdatesResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListVaultMarketShareSeryUpdatesResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'data': ((json['data'] as Array<any>).map(ListVaultMarketShareSeryUpdatesItemFromJSON)),
    'pagination': !exists(json, 'pagination') ? undefined : PaginationFromJSON(json['pagination']),
    'meta': !exists(json, 'meta') ? undefined : json['meta'],
  };
}

export function ListVaultMarketShareSeryUpdatesResponseToJSON(value?: ListVaultMarketShareSeryUpdatesResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'data': ((value.data as Array<any>).map(ListVaultMarketShareSeryUpdatesItemToJSON)),
    'pagination': PaginationToJSON(value.pagination),
    'meta': value.meta,
  };
}

