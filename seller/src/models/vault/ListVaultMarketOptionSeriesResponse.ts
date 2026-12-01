import { exists, mapValues } from '../../runtime.ts';
import {
  ListVaultMarketOptionSeriesItem,
  ListVaultMarketOptionSeriesItemFromJSON,
  ListVaultMarketOptionSeriesItemFromJSONTyped,
  ListVaultMarketOptionSeriesItemToJSON,
} from './ListVaultMarketOptionSeriesItem.ts';
import {
  Pagination,
  PaginationFromJSON,
  PaginationFromJSONTyped,
  PaginationToJSON,
} from '../common/Pagination.ts';

/**
 * The canonical collection envelope. The array is ALWAYS under `data`, never under the noun — so one accessor works for every list endpoint.
 */
export interface ListVaultMarketOptionSeriesResponse {
  /**
   * The rows.
   */
  data: Array<ListVaultMarketOptionSeriesItem>;
  pagination?: Pagination;
  /**
   * Endpoint-specific extras that are NOT pagination — e.g. `pendingCents`, `basis`. Omitted when empty.
   */
  meta?: { [key: string]: object; };
}

export function ListVaultMarketOptionSeriesResponseFromJSON(json: any): ListVaultMarketOptionSeriesResponse {
  return ListVaultMarketOptionSeriesResponseFromJSONTyped(json, false);
}

export function ListVaultMarketOptionSeriesResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListVaultMarketOptionSeriesResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'data': ((json['data'] as Array<any>).map(ListVaultMarketOptionSeriesItemFromJSON)),
    'pagination': !exists(json, 'pagination') ? undefined : PaginationFromJSON(json['pagination']),
    'meta': !exists(json, 'meta') ? undefined : json['meta'],
  };
}

export function ListVaultMarketOptionSeriesResponseToJSON(value?: ListVaultMarketOptionSeriesResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'data': ((value.data as Array<any>).map(ListVaultMarketOptionSeriesItemToJSON)),
    'pagination': PaginationToJSON(value.pagination),
    'meta': value.meta,
  };
}

