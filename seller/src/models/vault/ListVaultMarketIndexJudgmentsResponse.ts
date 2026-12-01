import { exists, mapValues } from '../../runtime.ts';
import {
  ListVaultMarketIndexJudgmentsItem,
  ListVaultMarketIndexJudgmentsItemFromJSON,
  ListVaultMarketIndexJudgmentsItemFromJSONTyped,
  ListVaultMarketIndexJudgmentsItemToJSON,
} from './ListVaultMarketIndexJudgmentsItem.ts';
import {
  Pagination,
  PaginationFromJSON,
  PaginationFromJSONTyped,
  PaginationToJSON,
} from '../common/Pagination.ts';

/**
 * The canonical collection envelope. The array is ALWAYS under `data`, never under the noun — so one accessor works for every list endpoint.
 */
export interface ListVaultMarketIndexJudgmentsResponse {
  /**
   * The rows.
   */
  data: Array<ListVaultMarketIndexJudgmentsItem>;
  pagination?: Pagination;
  /**
   * Endpoint-specific extras that are NOT pagination — e.g. `pendingCents`, `basis`. Omitted when empty.
   */
  meta?: { [key: string]: object; };
}

export function ListVaultMarketIndexJudgmentsResponseFromJSON(json: any): ListVaultMarketIndexJudgmentsResponse {
  return ListVaultMarketIndexJudgmentsResponseFromJSONTyped(json, false);
}

export function ListVaultMarketIndexJudgmentsResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListVaultMarketIndexJudgmentsResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'data': ((json['data'] as Array<any>).map(ListVaultMarketIndexJudgmentsItemFromJSON)),
    'pagination': !exists(json, 'pagination') ? undefined : PaginationFromJSON(json['pagination']),
    'meta': !exists(json, 'meta') ? undefined : json['meta'],
  };
}

export function ListVaultMarketIndexJudgmentsResponseToJSON(value?: ListVaultMarketIndexJudgmentsResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'data': ((value.data as Array<any>).map(ListVaultMarketIndexJudgmentsItemToJSON)),
    'pagination': PaginationToJSON(value.pagination),
    'meta': value.meta,
  };
}

