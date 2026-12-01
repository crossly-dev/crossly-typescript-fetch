import { exists, mapValues } from '../../runtime.ts';
import {
  ListBuyerGiftCardsItem,
  ListBuyerGiftCardsItemFromJSON,
  ListBuyerGiftCardsItemFromJSONTyped,
  ListBuyerGiftCardsItemToJSON,
} from './ListBuyerGiftCardsItem.ts';
import {
  Pagination,
  PaginationFromJSON,
  PaginationFromJSONTyped,
  PaginationToJSON,
} from '../common/Pagination.ts';

/**
 * The canonical collection envelope. The array is ALWAYS under `data`, never under the noun — so one accessor works for every list endpoint.
 */
export interface ListBuyerGiftCardsResponse {
  /**
   * The rows.
   */
  data: Array<ListBuyerGiftCardsItem>;
  pagination?: Pagination;
  /**
   * Endpoint-specific extras that are NOT pagination — e.g. `pendingCents`, `basis`. Omitted when empty.
   */
  meta?: { [key: string]: object; };
}

export function ListBuyerGiftCardsResponseFromJSON(json: any): ListBuyerGiftCardsResponse {
  return ListBuyerGiftCardsResponseFromJSONTyped(json, false);
}

export function ListBuyerGiftCardsResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListBuyerGiftCardsResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'data': ((json['data'] as Array<any>).map(ListBuyerGiftCardsItemFromJSON)),
    'pagination': !exists(json, 'pagination') ? undefined : PaginationFromJSON(json['pagination']),
    'meta': !exists(json, 'meta') ? undefined : json['meta'],
  };
}

export function ListBuyerGiftCardsResponseToJSON(value?: ListBuyerGiftCardsResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'data': ((value.data as Array<any>).map(ListBuyerGiftCardsItemToJSON)),
    'pagination': PaginationToJSON(value.pagination),
    'meta': value.meta,
  };
}

