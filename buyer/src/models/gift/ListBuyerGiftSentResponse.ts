import { exists, mapValues } from '../../runtime.ts';
import {
  ListBuyerGiftSentItem,
  ListBuyerGiftSentItemFromJSON,
  ListBuyerGiftSentItemFromJSONTyped,
  ListBuyerGiftSentItemToJSON,
} from './ListBuyerGiftSentItem.ts';
import {
  Pagination,
  PaginationFromJSON,
  PaginationFromJSONTyped,
  PaginationToJSON,
} from '../common/Pagination.ts';

/**
 * The canonical collection envelope. The array is ALWAYS under `data`, never under the noun — so one accessor works for every list endpoint.
 */
export interface ListBuyerGiftSentResponse {
  /**
   * The rows.
   */
  data: Array<ListBuyerGiftSentItem>;
  pagination?: Pagination;
  /**
   * Endpoint-specific extras that are NOT pagination — e.g. `pendingCents`, `basis`. Omitted when empty.
   */
  meta?: { [key: string]: object; };
}

export function ListBuyerGiftSentResponseFromJSON(json: any): ListBuyerGiftSentResponse {
  return ListBuyerGiftSentResponseFromJSONTyped(json, false);
}

export function ListBuyerGiftSentResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListBuyerGiftSentResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'data': ((json['data'] as Array<any>).map(ListBuyerGiftSentItemFromJSON)),
    'pagination': !exists(json, 'pagination') ? undefined : PaginationFromJSON(json['pagination']),
    'meta': !exists(json, 'meta') ? undefined : json['meta'],
  };
}

export function ListBuyerGiftSentResponseToJSON(value?: ListBuyerGiftSentResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'data': ((value.data as Array<any>).map(ListBuyerGiftSentItemToJSON)),
    'pagination': PaginationToJSON(value.pagination),
    'meta': value.meta,
  };
}

