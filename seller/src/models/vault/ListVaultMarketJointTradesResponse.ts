import { exists, mapValues } from '../../runtime.ts';
import {
  ListVaultMarketJointTradesItem,
  ListVaultMarketJointTradesItemFromJSON,
  ListVaultMarketJointTradesItemFromJSONTyped,
  ListVaultMarketJointTradesItemToJSON,
} from './ListVaultMarketJointTradesItem.ts';
import {
  Pagination,
  PaginationFromJSON,
  PaginationFromJSONTyped,
  PaginationToJSON,
} from '../common/Pagination.ts';

/**
 * The canonical collection envelope. The array is ALWAYS under `data`, never under the noun — so one accessor works for every list endpoint.
 */
export interface ListVaultMarketJointTradesResponse {
  /**
   * The rows.
   */
  data: Array<ListVaultMarketJointTradesItem>;
  pagination?: Pagination;
  /**
   * Endpoint-specific extras that are NOT pagination — e.g. `pendingCents`, `basis`. Omitted when empty.
   */
  meta?: { [key: string]: object; };
}

export function ListVaultMarketJointTradesResponseFromJSON(json: any): ListVaultMarketJointTradesResponse {
  return ListVaultMarketJointTradesResponseFromJSONTyped(json, false);
}

export function ListVaultMarketJointTradesResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListVaultMarketJointTradesResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'data': ((json['data'] as Array<any>).map(ListVaultMarketJointTradesItemFromJSON)),
    'pagination': !exists(json, 'pagination') ? undefined : PaginationFromJSON(json['pagination']),
    'meta': !exists(json, 'meta') ? undefined : json['meta'],
  };
}

export function ListVaultMarketJointTradesResponseToJSON(value?: ListVaultMarketJointTradesResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'data': ((value.data as Array<any>).map(ListVaultMarketJointTradesItemToJSON)),
    'pagination': PaginationToJSON(value.pagination),
    'meta': value.meta,
  };
}

