import { exists, mapValues } from '../../runtime.ts';
import {
  ListBuyerVaultMarketOptionSeriesItem,
  ListBuyerVaultMarketOptionSeriesItemFromJSON,
  ListBuyerVaultMarketOptionSeriesItemFromJSONTyped,
  ListBuyerVaultMarketOptionSeriesItemToJSON,
} from './ListBuyerVaultMarketOptionSeriesItem.ts';
import {
  Pagination,
  PaginationFromJSON,
  PaginationFromJSONTyped,
  PaginationToJSON,
} from '../common/Pagination.ts';

/**
 * The canonical collection envelope. The array is ALWAYS under `data`, never under the noun — so one accessor works for every list endpoint.
 */
export interface ListBuyerVaultMarketOptionSeriesResponse {
  /**
   * The rows.
   */
  data: Array<ListBuyerVaultMarketOptionSeriesItem>;
  pagination?: Pagination;
  /**
   * Endpoint-specific extras that are NOT pagination — e.g. `pendingCents`, `basis`. Omitted when empty.
   */
  meta?: { [key: string]: object; };
}

export function ListBuyerVaultMarketOptionSeriesResponseFromJSON(json: any): ListBuyerVaultMarketOptionSeriesResponse {
  return ListBuyerVaultMarketOptionSeriesResponseFromJSONTyped(json, false);
}

export function ListBuyerVaultMarketOptionSeriesResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListBuyerVaultMarketOptionSeriesResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'data': ((json['data'] as Array<any>).map(ListBuyerVaultMarketOptionSeriesItemFromJSON)),
    'pagination': !exists(json, 'pagination') ? undefined : PaginationFromJSON(json['pagination']),
    'meta': !exists(json, 'meta') ? undefined : json['meta'],
  };
}

export function ListBuyerVaultMarketOptionSeriesResponseToJSON(value?: ListBuyerVaultMarketOptionSeriesResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'data': ((value.data as Array<any>).map(ListBuyerVaultMarketOptionSeriesItemToJSON)),
    'pagination': PaginationToJSON(value.pagination),
    'meta': value.meta,
  };
}

