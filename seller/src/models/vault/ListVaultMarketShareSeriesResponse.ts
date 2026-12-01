import { exists, mapValues } from '../../runtime.ts';
import {
  ListVaultMarketShareSeriesItem,
  ListVaultMarketShareSeriesItemFromJSON,
  ListVaultMarketShareSeriesItemFromJSONTyped,
  ListVaultMarketShareSeriesItemToJSON,
} from './ListVaultMarketShareSeriesItem.ts';
import {
  Pagination,
  PaginationFromJSON,
  PaginationFromJSONTyped,
  PaginationToJSON,
} from '../common/Pagination.ts';

/**
 * The canonical collection envelope. The array is ALWAYS under `data`, never under the noun — so one accessor works for every list endpoint.
 */
export interface ListVaultMarketShareSeriesResponse {
  /**
   * The rows.
   */
  data: Array<ListVaultMarketShareSeriesItem>;
  pagination?: Pagination;
  /**
   * Endpoint-specific extras that are NOT pagination — e.g. `pendingCents`, `basis`. Omitted when empty.
   */
  meta?: { [key: string]: object; };
}

export function ListVaultMarketShareSeriesResponseFromJSON(json: any): ListVaultMarketShareSeriesResponse {
  return ListVaultMarketShareSeriesResponseFromJSONTyped(json, false);
}

export function ListVaultMarketShareSeriesResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListVaultMarketShareSeriesResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'data': ((json['data'] as Array<any>).map(ListVaultMarketShareSeriesItemFromJSON)),
    'pagination': !exists(json, 'pagination') ? undefined : PaginationFromJSON(json['pagination']),
    'meta': !exists(json, 'meta') ? undefined : json['meta'],
  };
}

export function ListVaultMarketShareSeriesResponseToJSON(value?: ListVaultMarketShareSeriesResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'data': ((value.data as Array<any>).map(ListVaultMarketShareSeriesItemToJSON)),
    'pagination': PaginationToJSON(value.pagination),
    'meta': value.meta,
  };
}

