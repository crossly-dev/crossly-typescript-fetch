import { exists, mapValues } from '../../runtime.ts';
import {
  ListVaultMarketWidgetTokensItem,
  ListVaultMarketWidgetTokensItemFromJSON,
  ListVaultMarketWidgetTokensItemFromJSONTyped,
  ListVaultMarketWidgetTokensItemToJSON,
} from './ListVaultMarketWidgetTokensItem.ts';
import {
  Pagination,
  PaginationFromJSON,
  PaginationFromJSONTyped,
  PaginationToJSON,
} from '../common/Pagination.ts';

/**
 * The canonical collection envelope. The array is ALWAYS under `data`, never under the noun — so one accessor works for every list endpoint.
 */
export interface ListVaultMarketWidgetTokensResponse {
  /**
   * The rows.
   */
  data: Array<ListVaultMarketWidgetTokensItem>;
  pagination?: Pagination;
  /**
   * Endpoint-specific extras that are NOT pagination — e.g. `pendingCents`, `basis`. Omitted when empty.
   */
  meta?: { [key: string]: object; };
}

export function ListVaultMarketWidgetTokensResponseFromJSON(json: any): ListVaultMarketWidgetTokensResponse {
  return ListVaultMarketWidgetTokensResponseFromJSONTyped(json, false);
}

export function ListVaultMarketWidgetTokensResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListVaultMarketWidgetTokensResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'data': ((json['data'] as Array<any>).map(ListVaultMarketWidgetTokensItemFromJSON)),
    'pagination': !exists(json, 'pagination') ? undefined : PaginationFromJSON(json['pagination']),
    'meta': !exists(json, 'meta') ? undefined : json['meta'],
  };
}

export function ListVaultMarketWidgetTokensResponseToJSON(value?: ListVaultMarketWidgetTokensResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'data': ((value.data as Array<any>).map(ListVaultMarketWidgetTokensItemToJSON)),
    'pagination': PaginationToJSON(value.pagination),
    'meta': value.meta,
  };
}

