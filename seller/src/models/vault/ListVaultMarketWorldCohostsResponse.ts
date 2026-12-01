import { exists, mapValues } from '../../runtime.ts';
import {
  ListVaultMarketWorldCohostsItem,
  ListVaultMarketWorldCohostsItemFromJSON,
  ListVaultMarketWorldCohostsItemFromJSONTyped,
  ListVaultMarketWorldCohostsItemToJSON,
} from './ListVaultMarketWorldCohostsItem.ts';
import {
  Pagination,
  PaginationFromJSON,
  PaginationFromJSONTyped,
  PaginationToJSON,
} from '../common/Pagination.ts';

/**
 * The canonical collection envelope. The array is ALWAYS under `data`, never under the noun — so one accessor works for every list endpoint.
 */
export interface ListVaultMarketWorldCohostsResponse {
  /**
   * The rows.
   */
  data: Array<ListVaultMarketWorldCohostsItem>;
  pagination?: Pagination;
  /**
   * Endpoint-specific extras that are NOT pagination — e.g. `pendingCents`, `basis`. Omitted when empty.
   */
  meta?: { [key: string]: object; };
}

export function ListVaultMarketWorldCohostsResponseFromJSON(json: any): ListVaultMarketWorldCohostsResponse {
  return ListVaultMarketWorldCohostsResponseFromJSONTyped(json, false);
}

export function ListVaultMarketWorldCohostsResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListVaultMarketWorldCohostsResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'data': ((json['data'] as Array<any>).map(ListVaultMarketWorldCohostsItemFromJSON)),
    'pagination': !exists(json, 'pagination') ? undefined : PaginationFromJSON(json['pagination']),
    'meta': !exists(json, 'meta') ? undefined : json['meta'],
  };
}

export function ListVaultMarketWorldCohostsResponseToJSON(value?: ListVaultMarketWorldCohostsResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'data': ((value.data as Array<any>).map(ListVaultMarketWorldCohostsItemToJSON)),
    'pagination': PaginationToJSON(value.pagination),
    'meta': value.meta,
  };
}

