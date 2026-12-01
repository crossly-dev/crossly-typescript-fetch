import { exists, mapValues } from '../../runtime.ts';
import {
  ListBuyerLoyaltyItem,
  ListBuyerLoyaltyItemFromJSON,
  ListBuyerLoyaltyItemFromJSONTyped,
  ListBuyerLoyaltyItemToJSON,
} from './ListBuyerLoyaltyItem.ts';
import {
  Pagination,
  PaginationFromJSON,
  PaginationFromJSONTyped,
  PaginationToJSON,
} from '../common/Pagination.ts';

/**
 * The canonical collection envelope. The array is ALWAYS under `data`, never under the noun — so one accessor works for every list endpoint.
 */
export interface ListBuyerLoyaltyResponse {
  /**
   * The rows.
   */
  data: Array<ListBuyerLoyaltyItem>;
  pagination?: Pagination;
  /**
   * Endpoint-specific extras that are NOT pagination — e.g. `pendingCents`, `basis`. Omitted when empty.
   */
  meta?: { [key: string]: object; };
}

export function ListBuyerLoyaltyResponseFromJSON(json: any): ListBuyerLoyaltyResponse {
  return ListBuyerLoyaltyResponseFromJSONTyped(json, false);
}

export function ListBuyerLoyaltyResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListBuyerLoyaltyResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'data': ((json['data'] as Array<any>).map(ListBuyerLoyaltyItemFromJSON)),
    'pagination': !exists(json, 'pagination') ? undefined : PaginationFromJSON(json['pagination']),
    'meta': !exists(json, 'meta') ? undefined : json['meta'],
  };
}

export function ListBuyerLoyaltyResponseToJSON(value?: ListBuyerLoyaltyResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'data': ((value.data as Array<any>).map(ListBuyerLoyaltyItemToJSON)),
    'pagination': PaginationToJSON(value.pagination),
    'meta': value.meta,
  };
}

