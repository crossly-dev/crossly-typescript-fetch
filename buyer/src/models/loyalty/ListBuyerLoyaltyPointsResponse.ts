import { exists, mapValues } from '../../runtime.ts';
import {
  ListBuyerLoyaltyPointsItem,
  ListBuyerLoyaltyPointsItemFromJSON,
  ListBuyerLoyaltyPointsItemFromJSONTyped,
  ListBuyerLoyaltyPointsItemToJSON,
} from './ListBuyerLoyaltyPointsItem.ts';
import {
  Pagination,
  PaginationFromJSON,
  PaginationFromJSONTyped,
  PaginationToJSON,
} from '../common/Pagination.ts';

/**
 * The canonical collection envelope. The array is ALWAYS under `data`, never under the noun — so one accessor works for every list endpoint.
 */
export interface ListBuyerLoyaltyPointsResponse {
  /**
   * The rows.
   */
  data: Array<ListBuyerLoyaltyPointsItem>;
  pagination?: Pagination;
  /**
   * Endpoint-specific extras that are NOT pagination — e.g. `pendingCents`, `basis`. Omitted when empty.
   */
  meta?: { [key: string]: object; };
}

export function ListBuyerLoyaltyPointsResponseFromJSON(json: any): ListBuyerLoyaltyPointsResponse {
  return ListBuyerLoyaltyPointsResponseFromJSONTyped(json, false);
}

export function ListBuyerLoyaltyPointsResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListBuyerLoyaltyPointsResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'data': ((json['data'] as Array<any>).map(ListBuyerLoyaltyPointsItemFromJSON)),
    'pagination': !exists(json, 'pagination') ? undefined : PaginationFromJSON(json['pagination']),
    'meta': !exists(json, 'meta') ? undefined : json['meta'],
  };
}

export function ListBuyerLoyaltyPointsResponseToJSON(value?: ListBuyerLoyaltyPointsResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'data': ((value.data as Array<any>).map(ListBuyerLoyaltyPointsItemToJSON)),
    'pagination': PaginationToJSON(value.pagination),
    'meta': value.meta,
  };
}

