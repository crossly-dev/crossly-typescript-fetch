import { exists, mapValues } from '../../runtime.ts';
import {
  ListBuyerAuctionsItem,
  ListBuyerAuctionsItemFromJSON,
  ListBuyerAuctionsItemFromJSONTyped,
  ListBuyerAuctionsItemToJSON,
} from './ListBuyerAuctionsItem.ts';
import {
  Pagination,
  PaginationFromJSON,
  PaginationFromJSONTyped,
  PaginationToJSON,
} from '../common/Pagination.ts';

/**
 * The canonical collection envelope. The array is ALWAYS under `data`, never under the noun — so one accessor works for every list endpoint.
 */
export interface ListBuyerAuctionsResponse {
  /**
   * The rows.
   */
  data: Array<ListBuyerAuctionsItem>;
  pagination?: Pagination;
  /**
   * Endpoint-specific extras that are NOT pagination — e.g. `pendingCents`, `basis`. Omitted when empty.
   */
  meta?: { [key: string]: object; };
}

export function ListBuyerAuctionsResponseFromJSON(json: any): ListBuyerAuctionsResponse {
  return ListBuyerAuctionsResponseFromJSONTyped(json, false);
}

export function ListBuyerAuctionsResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListBuyerAuctionsResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'data': ((json['data'] as Array<any>).map(ListBuyerAuctionsItemFromJSON)),
    'pagination': !exists(json, 'pagination') ? undefined : PaginationFromJSON(json['pagination']),
    'meta': !exists(json, 'meta') ? undefined : json['meta'],
  };
}

export function ListBuyerAuctionsResponseToJSON(value?: ListBuyerAuctionsResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'data': ((value.data as Array<any>).map(ListBuyerAuctionsItemToJSON)),
    'pagination': PaginationToJSON(value.pagination),
    'meta': value.meta,
  };
}

