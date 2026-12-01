import { exists, mapValues } from '../../runtime.ts';
import {
  ListVaultMarketPositionsRiskItem,
  ListVaultMarketPositionsRiskItemFromJSON,
  ListVaultMarketPositionsRiskItemFromJSONTyped,
  ListVaultMarketPositionsRiskItemToJSON,
} from './ListVaultMarketPositionsRiskItem.ts';
import {
  Pagination,
  PaginationFromJSON,
  PaginationFromJSONTyped,
  PaginationToJSON,
} from '../common/Pagination.ts';

/**
 * The canonical collection envelope. The array is ALWAYS under `data`, never under the noun — so one accessor works for every list endpoint.
 */
export interface ListVaultMarketPositionsRiskResponse {
  /**
   * The rows.
   */
  data: Array<ListVaultMarketPositionsRiskItem>;
  pagination?: Pagination;
  /**
   * Endpoint-specific extras that are NOT pagination — e.g. `pendingCents`, `basis`. Omitted when empty.
   */
  meta?: { [key: string]: object; };
}

export function ListVaultMarketPositionsRiskResponseFromJSON(json: any): ListVaultMarketPositionsRiskResponse {
  return ListVaultMarketPositionsRiskResponseFromJSONTyped(json, false);
}

export function ListVaultMarketPositionsRiskResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListVaultMarketPositionsRiskResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'data': ((json['data'] as Array<any>).map(ListVaultMarketPositionsRiskItemFromJSON)),
    'pagination': !exists(json, 'pagination') ? undefined : PaginationFromJSON(json['pagination']),
    'meta': !exists(json, 'meta') ? undefined : json['meta'],
  };
}

export function ListVaultMarketPositionsRiskResponseToJSON(value?: ListVaultMarketPositionsRiskResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'data': ((value.data as Array<any>).map(ListVaultMarketPositionsRiskItemToJSON)),
    'pagination': PaginationToJSON(value.pagination),
    'meta': value.meta,
  };
}

