import { exists, mapValues } from '../../runtime.ts';
import {
  ListVaultMarketShareCardsItem,
  ListVaultMarketShareCardsItemFromJSON,
  ListVaultMarketShareCardsItemFromJSONTyped,
  ListVaultMarketShareCardsItemToJSON,
} from './ListVaultMarketShareCardsItem.ts';
import {
  Pagination,
  PaginationFromJSON,
  PaginationFromJSONTyped,
  PaginationToJSON,
} from '../common/Pagination.ts';

/**
 * The canonical collection envelope. The array is ALWAYS under `data`, never under the noun — so one accessor works for every list endpoint.
 */
export interface ListVaultMarketShareCardsResponse {
  /**
   * The rows.
   */
  data: Array<ListVaultMarketShareCardsItem>;
  pagination?: Pagination;
  /**
   * Endpoint-specific extras that are NOT pagination — e.g. `pendingCents`, `basis`. Omitted when empty.
   */
  meta?: { [key: string]: object; };
}

export function ListVaultMarketShareCardsResponseFromJSON(json: any): ListVaultMarketShareCardsResponse {
  return ListVaultMarketShareCardsResponseFromJSONTyped(json, false);
}

export function ListVaultMarketShareCardsResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListVaultMarketShareCardsResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'data': ((json['data'] as Array<any>).map(ListVaultMarketShareCardsItemFromJSON)),
    'pagination': !exists(json, 'pagination') ? undefined : PaginationFromJSON(json['pagination']),
    'meta': !exists(json, 'meta') ? undefined : json['meta'],
  };
}

export function ListVaultMarketShareCardsResponseToJSON(value?: ListVaultMarketShareCardsResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'data': ((value.data as Array<any>).map(ListVaultMarketShareCardsItemToJSON)),
    'pagination': PaginationToJSON(value.pagination),
    'meta': value.meta,
  };
}

