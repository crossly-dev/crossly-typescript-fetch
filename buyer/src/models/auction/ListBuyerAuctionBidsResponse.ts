import { exists, mapValues } from '../../runtime.ts';
import {
  ListBuyerAuctionBidsItem,
  ListBuyerAuctionBidsItemFromJSON,
  ListBuyerAuctionBidsItemFromJSONTyped,
  ListBuyerAuctionBidsItemToJSON,
} from './ListBuyerAuctionBidsItem.ts';
import {
  Pagination,
  PaginationFromJSON,
  PaginationFromJSONTyped,
  PaginationToJSON,
} from '../common/Pagination.ts';

/**
 * The canonical collection envelope. The array is ALWAYS under `data`, never under the noun — so one accessor works for every list endpoint.
 */
export interface ListBuyerAuctionBidsResponse {
  /**
   * The rows.
   */
  data: Array<ListBuyerAuctionBidsItem>;
  pagination?: Pagination;
  /**
   * Endpoint-specific extras that are NOT pagination — e.g. `pendingCents`, `basis`. Omitted when empty.
   */
  meta?: { [key: string]: object; };
}

export function ListBuyerAuctionBidsResponseFromJSON(json: any): ListBuyerAuctionBidsResponse {
  return ListBuyerAuctionBidsResponseFromJSONTyped(json, false);
}

export function ListBuyerAuctionBidsResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListBuyerAuctionBidsResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'data': ((json['data'] as Array<any>).map(ListBuyerAuctionBidsItemFromJSON)),
    'pagination': !exists(json, 'pagination') ? undefined : PaginationFromJSON(json['pagination']),
    'meta': !exists(json, 'meta') ? undefined : json['meta'],
  };
}

export function ListBuyerAuctionBidsResponseToJSON(value?: ListBuyerAuctionBidsResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'data': ((value.data as Array<any>).map(ListBuyerAuctionBidsItemToJSON)),
    'pagination': PaginationToJSON(value.pagination),
    'meta': value.meta,
  };
}

