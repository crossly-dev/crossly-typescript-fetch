import { exists, mapValues } from '../../runtime.ts';
import {
  ListVaultMarketOptionStrategiesItem,
  ListVaultMarketOptionStrategiesItemFromJSON,
  ListVaultMarketOptionStrategiesItemFromJSONTyped,
  ListVaultMarketOptionStrategiesItemToJSON,
} from './ListVaultMarketOptionStrategiesItem.ts';
import {
  Pagination,
  PaginationFromJSON,
  PaginationFromJSONTyped,
  PaginationToJSON,
} from '../common/Pagination.ts';

/**
 * The canonical collection envelope. The array is ALWAYS under `data`, never under the noun — so one accessor works for every list endpoint.
 */
export interface ListVaultMarketOptionStrategiesResponse {
  /**
   * The rows.
   */
  data: Array<ListVaultMarketOptionStrategiesItem>;
  pagination?: Pagination;
  /**
   * Endpoint-specific extras that are NOT pagination — e.g. `pendingCents`, `basis`. Omitted when empty.
   */
  meta?: { [key: string]: object; };
}

export function ListVaultMarketOptionStrategiesResponseFromJSON(json: any): ListVaultMarketOptionStrategiesResponse {
  return ListVaultMarketOptionStrategiesResponseFromJSONTyped(json, false);
}

export function ListVaultMarketOptionStrategiesResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListVaultMarketOptionStrategiesResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'data': ((json['data'] as Array<any>).map(ListVaultMarketOptionStrategiesItemFromJSON)),
    'pagination': !exists(json, 'pagination') ? undefined : PaginationFromJSON(json['pagination']),
    'meta': !exists(json, 'meta') ? undefined : json['meta'],
  };
}

export function ListVaultMarketOptionStrategiesResponseToJSON(value?: ListVaultMarketOptionStrategiesResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'data': ((value.data as Array<any>).map(ListVaultMarketOptionStrategiesItemToJSON)),
    'pagination': PaginationToJSON(value.pagination),
    'meta': value.meta,
  };
}

