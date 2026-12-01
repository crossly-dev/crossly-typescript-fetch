import { exists, mapValues } from '../../runtime.ts';
import {
  ListBuyerListingSellerReviewsItem,
  ListBuyerListingSellerReviewsItemFromJSON,
  ListBuyerListingSellerReviewsItemFromJSONTyped,
  ListBuyerListingSellerReviewsItemToJSON,
} from './ListBuyerListingSellerReviewsItem.ts';
import {
  Pagination,
  PaginationFromJSON,
  PaginationFromJSONTyped,
  PaginationToJSON,
} from '../common/Pagination.ts';

/**
 * The canonical collection envelope. The array is ALWAYS under `data`, never under the noun — so one accessor works for every list endpoint.
 */
export interface ListBuyerListingSellerReviewsResponse {
  /**
   * The rows.
   */
  data: Array<ListBuyerListingSellerReviewsItem>;
  pagination?: Pagination;
  /**
   * Endpoint-specific extras that are NOT pagination — e.g. `pendingCents`, `basis`. Omitted when empty.
   */
  meta?: { [key: string]: object; };
}

export function ListBuyerListingSellerReviewsResponseFromJSON(json: any): ListBuyerListingSellerReviewsResponse {
  return ListBuyerListingSellerReviewsResponseFromJSONTyped(json, false);
}

export function ListBuyerListingSellerReviewsResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListBuyerListingSellerReviewsResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'data': ((json['data'] as Array<any>).map(ListBuyerListingSellerReviewsItemFromJSON)),
    'pagination': !exists(json, 'pagination') ? undefined : PaginationFromJSON(json['pagination']),
    'meta': !exists(json, 'meta') ? undefined : json['meta'],
  };
}

export function ListBuyerListingSellerReviewsResponseToJSON(value?: ListBuyerListingSellerReviewsResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'data': ((value.data as Array<any>).map(ListBuyerListingSellerReviewsItemToJSON)),
    'pagination': PaginationToJSON(value.pagination),
    'meta': value.meta,
  };
}

