import { exists, mapValues } from '../../runtime.ts';
import {
  ListDiscountGiftCardsItem,
  ListDiscountGiftCardsItemFromJSON,
  ListDiscountGiftCardsItemFromJSONTyped,
  ListDiscountGiftCardsItemToJSON,
} from './ListDiscountGiftCardsItem.ts';
import {
  Pagination,
  PaginationFromJSON,
  PaginationFromJSONTyped,
  PaginationToJSON,
} from '../common/Pagination.ts';

/**
 * The canonical collection envelope. The array is ALWAYS under `data`, never under the noun — so one accessor works for every list endpoint.
 */
export interface ListDiscountGiftCardsResponse {
  /**
   * The rows.
   */
  data: Array<ListDiscountGiftCardsItem>;
  pagination?: Pagination;
  /**
   * Endpoint-specific extras that are NOT pagination — e.g. `pendingCents`, `basis`. Omitted when empty.
   */
  meta?: { [key: string]: object; };
}

export function ListDiscountGiftCardsResponseFromJSON(json: any): ListDiscountGiftCardsResponse {
  return ListDiscountGiftCardsResponseFromJSONTyped(json, false);
}

export function ListDiscountGiftCardsResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListDiscountGiftCardsResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'data': ((json['data'] as Array<any>).map(ListDiscountGiftCardsItemFromJSON)),
    'pagination': !exists(json, 'pagination') ? undefined : PaginationFromJSON(json['pagination']),
    'meta': !exists(json, 'meta') ? undefined : json['meta'],
  };
}

export function ListDiscountGiftCardsResponseToJSON(value?: ListDiscountGiftCardsResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'data': ((value.data as Array<any>).map(ListDiscountGiftCardsItemToJSON)),
    'pagination': PaginationToJSON(value.pagination),
    'meta': value.meta,
  };
}

