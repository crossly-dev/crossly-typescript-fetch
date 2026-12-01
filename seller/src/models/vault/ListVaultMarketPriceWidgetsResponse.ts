import { exists, mapValues } from '../../runtime.ts';
import {
  ListVaultMarketPriceWidgetsItem,
  ListVaultMarketPriceWidgetsItemFromJSON,
  ListVaultMarketPriceWidgetsItemFromJSONTyped,
  ListVaultMarketPriceWidgetsItemToJSON,
} from './ListVaultMarketPriceWidgetsItem.ts';
import {
  Pagination,
  PaginationFromJSON,
  PaginationFromJSONTyped,
  PaginationToJSON,
} from '../common/Pagination.ts';

/**
 * The canonical collection envelope. The array is ALWAYS under `data`, never under the noun — so one accessor works for every list endpoint.
 */
export interface ListVaultMarketPriceWidgetsResponse {
  /**
   * The rows.
   */
  data: Array<ListVaultMarketPriceWidgetsItem>;
  pagination?: Pagination;
  /**
   * Endpoint-specific extras that are NOT pagination — e.g. `pendingCents`, `basis`. Omitted when empty.
   */
  meta?: { [key: string]: object; };
}

export function ListVaultMarketPriceWidgetsResponseFromJSON(json: any): ListVaultMarketPriceWidgetsResponse {
  return ListVaultMarketPriceWidgetsResponseFromJSONTyped(json, false);
}

export function ListVaultMarketPriceWidgetsResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListVaultMarketPriceWidgetsResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'data': ((json['data'] as Array<any>).map(ListVaultMarketPriceWidgetsItemFromJSON)),
    'pagination': !exists(json, 'pagination') ? undefined : PaginationFromJSON(json['pagination']),
    'meta': !exists(json, 'meta') ? undefined : json['meta'],
  };
}

export function ListVaultMarketPriceWidgetsResponseToJSON(value?: ListVaultMarketPriceWidgetsResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'data': ((value.data as Array<any>).map(ListVaultMarketPriceWidgetsItemToJSON)),
    'pagination': PaginationToJSON(value.pagination),
    'meta': value.meta,
  };
}

