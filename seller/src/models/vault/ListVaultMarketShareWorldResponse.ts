import { exists, mapValues } from '../../runtime.ts';
import {
  ListVaultMarketShareWorldItem,
  ListVaultMarketShareWorldItemFromJSON,
  ListVaultMarketShareWorldItemFromJSONTyped,
  ListVaultMarketShareWorldItemToJSON,
} from './ListVaultMarketShareWorldItem.ts';
import {
  Pagination,
  PaginationFromJSON,
  PaginationFromJSONTyped,
  PaginationToJSON,
} from '../common/Pagination.ts';

/**
 * The canonical collection envelope. The array is ALWAYS under `data`, never under the noun — so one accessor works for every list endpoint.
 */
export interface ListVaultMarketShareWorldResponse {
  /**
   * The rows.
   */
  data: Array<ListVaultMarketShareWorldItem>;
  pagination?: Pagination;
  /**
   * Endpoint-specific extras that are NOT pagination — e.g. `pendingCents`, `basis`. Omitted when empty.
   */
  meta?: { [key: string]: object; };
}

export function ListVaultMarketShareWorldResponseFromJSON(json: any): ListVaultMarketShareWorldResponse {
  return ListVaultMarketShareWorldResponseFromJSONTyped(json, false);
}

export function ListVaultMarketShareWorldResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListVaultMarketShareWorldResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'data': ((json['data'] as Array<any>).map(ListVaultMarketShareWorldItemFromJSON)),
    'pagination': !exists(json, 'pagination') ? undefined : PaginationFromJSON(json['pagination']),
    'meta': !exists(json, 'meta') ? undefined : json['meta'],
  };
}

export function ListVaultMarketShareWorldResponseToJSON(value?: ListVaultMarketShareWorldResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'data': ((value.data as Array<any>).map(ListVaultMarketShareWorldItemToJSON)),
    'pagination': PaginationToJSON(value.pagination),
    'meta': value.meta,
  };
}

