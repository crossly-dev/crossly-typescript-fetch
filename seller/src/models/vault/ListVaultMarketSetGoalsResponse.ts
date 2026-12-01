import { exists, mapValues } from '../../runtime.ts';
import {
  ListVaultMarketSetGoalsItem,
  ListVaultMarketSetGoalsItemFromJSON,
  ListVaultMarketSetGoalsItemFromJSONTyped,
  ListVaultMarketSetGoalsItemToJSON,
} from './ListVaultMarketSetGoalsItem.ts';
import {
  Pagination,
  PaginationFromJSON,
  PaginationFromJSONTyped,
  PaginationToJSON,
} from '../common/Pagination.ts';

/**
 * The canonical collection envelope. The array is ALWAYS under `data`, never under the noun — so one accessor works for every list endpoint.
 */
export interface ListVaultMarketSetGoalsResponse {
  /**
   * The rows.
   */
  data: Array<ListVaultMarketSetGoalsItem>;
  pagination?: Pagination;
  /**
   * Endpoint-specific extras that are NOT pagination — e.g. `pendingCents`, `basis`. Omitted when empty.
   */
  meta?: { [key: string]: object; };
}

export function ListVaultMarketSetGoalsResponseFromJSON(json: any): ListVaultMarketSetGoalsResponse {
  return ListVaultMarketSetGoalsResponseFromJSONTyped(json, false);
}

export function ListVaultMarketSetGoalsResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListVaultMarketSetGoalsResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'data': ((json['data'] as Array<any>).map(ListVaultMarketSetGoalsItemFromJSON)),
    'pagination': !exists(json, 'pagination') ? undefined : PaginationFromJSON(json['pagination']),
    'meta': !exists(json, 'meta') ? undefined : json['meta'],
  };
}

export function ListVaultMarketSetGoalsResponseToJSON(value?: ListVaultMarketSetGoalsResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'data': ((value.data as Array<any>).map(ListVaultMarketSetGoalsItemToJSON)),
    'pagination': PaginationToJSON(value.pagination),
    'meta': value.meta,
  };
}

