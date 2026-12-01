import { exists, mapValues } from '../../runtime.ts';
import {
  ListVaultMarketGradingCandidatesItem,
  ListVaultMarketGradingCandidatesItemFromJSON,
  ListVaultMarketGradingCandidatesItemFromJSONTyped,
  ListVaultMarketGradingCandidatesItemToJSON,
} from './ListVaultMarketGradingCandidatesItem.ts';
import {
  Pagination,
  PaginationFromJSON,
  PaginationFromJSONTyped,
  PaginationToJSON,
} from '../common/Pagination.ts';

/**
 * The canonical collection envelope. The array is ALWAYS under `data`, never under the noun — so one accessor works for every list endpoint.
 */
export interface ListVaultMarketGradingCandidatesResponse {
  /**
   * The rows.
   */
  data: Array<ListVaultMarketGradingCandidatesItem>;
  pagination?: Pagination;
  /**
   * Endpoint-specific extras that are NOT pagination — e.g. `pendingCents`, `basis`. Omitted when empty.
   */
  meta?: { [key: string]: object; };
}

export function ListVaultMarketGradingCandidatesResponseFromJSON(json: any): ListVaultMarketGradingCandidatesResponse {
  return ListVaultMarketGradingCandidatesResponseFromJSONTyped(json, false);
}

export function ListVaultMarketGradingCandidatesResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListVaultMarketGradingCandidatesResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'data': ((json['data'] as Array<any>).map(ListVaultMarketGradingCandidatesItemFromJSON)),
    'pagination': !exists(json, 'pagination') ? undefined : PaginationFromJSON(json['pagination']),
    'meta': !exists(json, 'meta') ? undefined : json['meta'],
  };
}

export function ListVaultMarketGradingCandidatesResponseToJSON(value?: ListVaultMarketGradingCandidatesResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'data': ((value.data as Array<any>).map(ListVaultMarketGradingCandidatesItemToJSON)),
    'pagination': PaginationToJSON(value.pagination),
    'meta': value.meta,
  };
}

