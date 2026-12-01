import { exists, mapValues } from '../../runtime.ts';
import {
  ListVaultMarketOptionCombosItem,
  ListVaultMarketOptionCombosItemFromJSON,
  ListVaultMarketOptionCombosItemFromJSONTyped,
  ListVaultMarketOptionCombosItemToJSON,
} from './ListVaultMarketOptionCombosItem.ts';
import {
  Pagination,
  PaginationFromJSON,
  PaginationFromJSONTyped,
  PaginationToJSON,
} from '../common/Pagination.ts';

/**
 * The canonical collection envelope. The array is ALWAYS under `data`, never under the noun — so one accessor works for every list endpoint.
 */
export interface ListVaultMarketOptionCombosResponse {
  /**
   * The rows.
   */
  data: Array<ListVaultMarketOptionCombosItem>;
  pagination?: Pagination;
  /**
   * Endpoint-specific extras that are NOT pagination — e.g. `pendingCents`, `basis`. Omitted when empty.
   */
  meta?: { [key: string]: object; };
}

export function ListVaultMarketOptionCombosResponseFromJSON(json: any): ListVaultMarketOptionCombosResponse {
  return ListVaultMarketOptionCombosResponseFromJSONTyped(json, false);
}

export function ListVaultMarketOptionCombosResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListVaultMarketOptionCombosResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'data': ((json['data'] as Array<any>).map(ListVaultMarketOptionCombosItemFromJSON)),
    'pagination': !exists(json, 'pagination') ? undefined : PaginationFromJSON(json['pagination']),
    'meta': !exists(json, 'meta') ? undefined : json['meta'],
  };
}

export function ListVaultMarketOptionCombosResponseToJSON(value?: ListVaultMarketOptionCombosResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'data': ((value.data as Array<any>).map(ListVaultMarketOptionCombosItemToJSON)),
    'pagination': PaginationToJSON(value.pagination),
    'meta': value.meta,
  };
}

