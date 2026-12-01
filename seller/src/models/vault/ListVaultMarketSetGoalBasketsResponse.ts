import { exists, mapValues } from '../../runtime.ts';
import {
  ListVaultMarketSetGoalBasketsItem,
  ListVaultMarketSetGoalBasketsItemFromJSON,
  ListVaultMarketSetGoalBasketsItemFromJSONTyped,
  ListVaultMarketSetGoalBasketsItemToJSON,
} from './ListVaultMarketSetGoalBasketsItem.ts';
import {
  Pagination,
  PaginationFromJSON,
  PaginationFromJSONTyped,
  PaginationToJSON,
} from '../common/Pagination.ts';

/**
 * The canonical collection envelope. The array is ALWAYS under `data`, never under the noun — so one accessor works for every list endpoint.
 */
export interface ListVaultMarketSetGoalBasketsResponse {
  /**
   * The rows.
   */
  data: Array<ListVaultMarketSetGoalBasketsItem>;
  pagination?: Pagination;
  /**
   * Endpoint-specific extras that are NOT pagination — e.g. `pendingCents`, `basis`. Omitted when empty.
   */
  meta?: { [key: string]: object; };
}

export function ListVaultMarketSetGoalBasketsResponseFromJSON(json: any): ListVaultMarketSetGoalBasketsResponse {
  return ListVaultMarketSetGoalBasketsResponseFromJSONTyped(json, false);
}

export function ListVaultMarketSetGoalBasketsResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListVaultMarketSetGoalBasketsResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'data': ((json['data'] as Array<any>).map(ListVaultMarketSetGoalBasketsItemFromJSON)),
    'pagination': !exists(json, 'pagination') ? undefined : PaginationFromJSON(json['pagination']),
    'meta': !exists(json, 'meta') ? undefined : json['meta'],
  };
}

export function ListVaultMarketSetGoalBasketsResponseToJSON(value?: ListVaultMarketSetGoalBasketsResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'data': ((value.data as Array<any>).map(ListVaultMarketSetGoalBasketsItemToJSON)),
    'pagination': PaginationToJSON(value.pagination),
    'meta': value.meta,
  };
}

