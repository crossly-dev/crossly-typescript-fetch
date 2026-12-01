import { exists, mapValues } from '../../runtime.ts';
import {
  ListVaultMarketShareAutoInvestRunsItem,
  ListVaultMarketShareAutoInvestRunsItemFromJSON,
  ListVaultMarketShareAutoInvestRunsItemFromJSONTyped,
  ListVaultMarketShareAutoInvestRunsItemToJSON,
} from './ListVaultMarketShareAutoInvestRunsItem.ts';
import {
  Pagination,
  PaginationFromJSON,
  PaginationFromJSONTyped,
  PaginationToJSON,
} from '../common/Pagination.ts';

/**
 * The canonical collection envelope. The array is ALWAYS under `data`, never under the noun — so one accessor works for every list endpoint.
 */
export interface ListVaultMarketShareAutoInvestRunsResponse {
  /**
   * The rows.
   */
  data: Array<ListVaultMarketShareAutoInvestRunsItem>;
  pagination?: Pagination;
  /**
   * Endpoint-specific extras that are NOT pagination — e.g. `pendingCents`, `basis`. Omitted when empty.
   */
  meta?: { [key: string]: object; };
}

export function ListVaultMarketShareAutoInvestRunsResponseFromJSON(json: any): ListVaultMarketShareAutoInvestRunsResponse {
  return ListVaultMarketShareAutoInvestRunsResponseFromJSONTyped(json, false);
}

export function ListVaultMarketShareAutoInvestRunsResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListVaultMarketShareAutoInvestRunsResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'data': ((json['data'] as Array<any>).map(ListVaultMarketShareAutoInvestRunsItemFromJSON)),
    'pagination': !exists(json, 'pagination') ? undefined : PaginationFromJSON(json['pagination']),
    'meta': !exists(json, 'meta') ? undefined : json['meta'],
  };
}

export function ListVaultMarketShareAutoInvestRunsResponseToJSON(value?: ListVaultMarketShareAutoInvestRunsResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'data': ((value.data as Array<any>).map(ListVaultMarketShareAutoInvestRunsItemToJSON)),
    'pagination': PaginationToJSON(value.pagination),
    'meta': value.meta,
  };
}

