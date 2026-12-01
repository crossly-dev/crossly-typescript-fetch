import { exists, mapValues } from '../../runtime.ts';
import {
  ListVaultMarketShareAutoInvestItem,
  ListVaultMarketShareAutoInvestItemFromJSON,
  ListVaultMarketShareAutoInvestItemFromJSONTyped,
  ListVaultMarketShareAutoInvestItemToJSON,
} from './ListVaultMarketShareAutoInvestItem.ts';
import {
  Pagination,
  PaginationFromJSON,
  PaginationFromJSONTyped,
  PaginationToJSON,
} from '../common/Pagination.ts';

/**
 * The canonical collection envelope. The array is ALWAYS under `data`, never under the noun — so one accessor works for every list endpoint.
 */
export interface ListVaultMarketShareAutoInvestResponse {
  /**
   * The rows.
   */
  data: Array<ListVaultMarketShareAutoInvestItem>;
  pagination?: Pagination;
  /**
   * Endpoint-specific extras that are NOT pagination — e.g. `pendingCents`, `basis`. Omitted when empty.
   */
  meta?: { [key: string]: object; };
}

export function ListVaultMarketShareAutoInvestResponseFromJSON(json: any): ListVaultMarketShareAutoInvestResponse {
  return ListVaultMarketShareAutoInvestResponseFromJSONTyped(json, false);
}

export function ListVaultMarketShareAutoInvestResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListVaultMarketShareAutoInvestResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'data': ((json['data'] as Array<any>).map(ListVaultMarketShareAutoInvestItemFromJSON)),
    'pagination': !exists(json, 'pagination') ? undefined : PaginationFromJSON(json['pagination']),
    'meta': !exists(json, 'meta') ? undefined : json['meta'],
  };
}

export function ListVaultMarketShareAutoInvestResponseToJSON(value?: ListVaultMarketShareAutoInvestResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'data': ((value.data as Array<any>).map(ListVaultMarketShareAutoInvestItemToJSON)),
    'pagination': PaginationToJSON(value.pagination),
    'meta': value.meta,
  };
}

