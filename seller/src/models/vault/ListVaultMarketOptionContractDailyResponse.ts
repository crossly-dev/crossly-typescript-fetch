import { exists, mapValues } from '../../runtime.ts';
import {
  ListVaultMarketOptionContractDailyItem,
  ListVaultMarketOptionContractDailyItemFromJSON,
  ListVaultMarketOptionContractDailyItemFromJSONTyped,
  ListVaultMarketOptionContractDailyItemToJSON,
} from './ListVaultMarketOptionContractDailyItem.ts';
import {
  Pagination,
  PaginationFromJSON,
  PaginationFromJSONTyped,
  PaginationToJSON,
} from '../common/Pagination.ts';

/**
 * The canonical collection envelope. The array is ALWAYS under `data`, never under the noun — so one accessor works for every list endpoint.
 */
export interface ListVaultMarketOptionContractDailyResponse {
  /**
   * The rows.
   */
  data: Array<ListVaultMarketOptionContractDailyItem>;
  pagination?: Pagination;
  /**
   * Endpoint-specific extras that are NOT pagination — e.g. `pendingCents`, `basis`. Omitted when empty.
   */
  meta?: { [key: string]: object; };
}

export function ListVaultMarketOptionContractDailyResponseFromJSON(json: any): ListVaultMarketOptionContractDailyResponse {
  return ListVaultMarketOptionContractDailyResponseFromJSONTyped(json, false);
}

export function ListVaultMarketOptionContractDailyResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListVaultMarketOptionContractDailyResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'data': ((json['data'] as Array<any>).map(ListVaultMarketOptionContractDailyItemFromJSON)),
    'pagination': !exists(json, 'pagination') ? undefined : PaginationFromJSON(json['pagination']),
    'meta': !exists(json, 'meta') ? undefined : json['meta'],
  };
}

export function ListVaultMarketOptionContractDailyResponseToJSON(value?: ListVaultMarketOptionContractDailyResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'data': ((value.data as Array<any>).map(ListVaultMarketOptionContractDailyItemToJSON)),
    'pagination': PaginationToJSON(value.pagination),
    'meta': value.meta,
  };
}

