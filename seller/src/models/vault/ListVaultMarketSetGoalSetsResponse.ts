import { exists, mapValues } from '../../runtime.ts';
import {
  ListVaultMarketSetGoalSetsItem,
  ListVaultMarketSetGoalSetsItemFromJSON,
  ListVaultMarketSetGoalSetsItemFromJSONTyped,
  ListVaultMarketSetGoalSetsItemToJSON,
} from './ListVaultMarketSetGoalSetsItem.ts';
import {
  Pagination,
  PaginationFromJSON,
  PaginationFromJSONTyped,
  PaginationToJSON,
} from '../common/Pagination.ts';

/**
 * The canonical collection envelope. The array is ALWAYS under `data`, never under the noun — so one accessor works for every list endpoint.
 */
export interface ListVaultMarketSetGoalSetsResponse {
  /**
   * The rows.
   */
  data: Array<ListVaultMarketSetGoalSetsItem>;
  pagination?: Pagination;
  /**
   * Endpoint-specific extras that are NOT pagination — e.g. `pendingCents`, `basis`. Omitted when empty.
   */
  meta?: { [key: string]: object; };
}

export function ListVaultMarketSetGoalSetsResponseFromJSON(json: any): ListVaultMarketSetGoalSetsResponse {
  return ListVaultMarketSetGoalSetsResponseFromJSONTyped(json, false);
}

export function ListVaultMarketSetGoalSetsResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListVaultMarketSetGoalSetsResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'data': ((json['data'] as Array<any>).map(ListVaultMarketSetGoalSetsItemFromJSON)),
    'pagination': !exists(json, 'pagination') ? undefined : PaginationFromJSON(json['pagination']),
    'meta': !exists(json, 'meta') ? undefined : json['meta'],
  };
}

export function ListVaultMarketSetGoalSetsResponseToJSON(value?: ListVaultMarketSetGoalSetsResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'data': ((value.data as Array<any>).map(ListVaultMarketSetGoalSetsItemToJSON)),
    'pagination': PaginationToJSON(value.pagination),
    'meta': value.meta,
  };
}

