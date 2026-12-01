import { exists, mapValues } from '../../runtime.ts';
import {
  ListVaultMarketPredictionProposalListedItem,
  ListVaultMarketPredictionProposalListedItemFromJSON,
  ListVaultMarketPredictionProposalListedItemFromJSONTyped,
  ListVaultMarketPredictionProposalListedItemToJSON,
} from './ListVaultMarketPredictionProposalListedItem.ts';
import {
  Pagination,
  PaginationFromJSON,
  PaginationFromJSONTyped,
  PaginationToJSON,
} from '../common/Pagination.ts';

/**
 * The canonical collection envelope. The array is ALWAYS under `data`, never under the noun — so one accessor works for every list endpoint.
 */
export interface ListVaultMarketPredictionProposalListedResponse {
  /**
   * The rows.
   */
  data: Array<ListVaultMarketPredictionProposalListedItem>;
  pagination?: Pagination;
  /**
   * Endpoint-specific extras that are NOT pagination — e.g. `pendingCents`, `basis`. Omitted when empty.
   */
  meta?: { [key: string]: object; };
}

export function ListVaultMarketPredictionProposalListedResponseFromJSON(json: any): ListVaultMarketPredictionProposalListedResponse {
  return ListVaultMarketPredictionProposalListedResponseFromJSONTyped(json, false);
}

export function ListVaultMarketPredictionProposalListedResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListVaultMarketPredictionProposalListedResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'data': ((json['data'] as Array<any>).map(ListVaultMarketPredictionProposalListedItemFromJSON)),
    'pagination': !exists(json, 'pagination') ? undefined : PaginationFromJSON(json['pagination']),
    'meta': !exists(json, 'meta') ? undefined : json['meta'],
  };
}

export function ListVaultMarketPredictionProposalListedResponseToJSON(value?: ListVaultMarketPredictionProposalListedResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'data': ((value.data as Array<any>).map(ListVaultMarketPredictionProposalListedItemToJSON)),
    'pagination': PaginationToJSON(value.pagination),
    'meta': value.meta,
  };
}

