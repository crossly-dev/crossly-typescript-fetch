import { exists, mapValues } from '../../runtime.ts';
import {
  ListVaultMarketAlertsItem,
  ListVaultMarketAlertsItemFromJSON,
  ListVaultMarketAlertsItemFromJSONTyped,
  ListVaultMarketAlertsItemToJSON,
} from './ListVaultMarketAlertsItem.ts';
import {
  Pagination,
  PaginationFromJSON,
  PaginationFromJSONTyped,
  PaginationToJSON,
} from '../common/Pagination.ts';

/**
 * The canonical collection envelope. The array is ALWAYS under `data`, never under the noun — so one accessor works for every list endpoint.
 */
export interface ListVaultMarketAlertsResponse {
  /**
   * The rows.
   */
  data: Array<ListVaultMarketAlertsItem>;
  pagination?: Pagination;
  /**
   * Endpoint-specific extras that are NOT pagination — e.g. `pendingCents`, `basis`. Omitted when empty.
   */
  meta?: { [key: string]: object; };
}

export function ListVaultMarketAlertsResponseFromJSON(json: any): ListVaultMarketAlertsResponse {
  return ListVaultMarketAlertsResponseFromJSONTyped(json, false);
}

export function ListVaultMarketAlertsResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListVaultMarketAlertsResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'data': ((json['data'] as Array<any>).map(ListVaultMarketAlertsItemFromJSON)),
    'pagination': !exists(json, 'pagination') ? undefined : PaginationFromJSON(json['pagination']),
    'meta': !exists(json, 'meta') ? undefined : json['meta'],
  };
}

export function ListVaultMarketAlertsResponseToJSON(value?: ListVaultMarketAlertsResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'data': ((value.data as Array<any>).map(ListVaultMarketAlertsItemToJSON)),
    'pagination': PaginationToJSON(value.pagination),
    'meta': value.meta,
  };
}

