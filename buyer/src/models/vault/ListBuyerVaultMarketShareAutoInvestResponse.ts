import { exists, mapValues } from '../../runtime.ts';
import {
  ListBuyerVaultMarketShareAutoInvestItem,
  ListBuyerVaultMarketShareAutoInvestItemFromJSON,
  ListBuyerVaultMarketShareAutoInvestItemFromJSONTyped,
  ListBuyerVaultMarketShareAutoInvestItemToJSON,
} from './ListBuyerVaultMarketShareAutoInvestItem.ts';
import {
  Pagination,
  PaginationFromJSON,
  PaginationFromJSONTyped,
  PaginationToJSON,
} from '../common/Pagination.ts';

/**
 * The canonical collection envelope. The array is ALWAYS under `data`, never under the noun — so one accessor works for every list endpoint.
 */
export interface ListBuyerVaultMarketShareAutoInvestResponse {
  /**
   * The rows.
   */
  data: Array<ListBuyerVaultMarketShareAutoInvestItem>;
  pagination?: Pagination;
  /**
   * Endpoint-specific extras that are NOT pagination — e.g. `pendingCents`, `basis`. Omitted when empty.
   */
  meta?: { [key: string]: object; };
}

export function ListBuyerVaultMarketShareAutoInvestResponseFromJSON(json: any): ListBuyerVaultMarketShareAutoInvestResponse {
  return ListBuyerVaultMarketShareAutoInvestResponseFromJSONTyped(json, false);
}

export function ListBuyerVaultMarketShareAutoInvestResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListBuyerVaultMarketShareAutoInvestResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'data': ((json['data'] as Array<any>).map(ListBuyerVaultMarketShareAutoInvestItemFromJSON)),
    'pagination': !exists(json, 'pagination') ? undefined : PaginationFromJSON(json['pagination']),
    'meta': !exists(json, 'meta') ? undefined : json['meta'],
  };
}

export function ListBuyerVaultMarketShareAutoInvestResponseToJSON(value?: ListBuyerVaultMarketShareAutoInvestResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'data': ((value.data as Array<any>).map(ListBuyerVaultMarketShareAutoInvestItemToJSON)),
    'pagination': PaginationToJSON(value.pagination),
    'meta': value.meta,
  };
}

