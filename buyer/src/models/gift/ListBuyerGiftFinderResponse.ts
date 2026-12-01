import { exists, mapValues } from '../../runtime.ts';
import {
  ListBuyerGiftFinderItem,
  ListBuyerGiftFinderItemFromJSON,
  ListBuyerGiftFinderItemFromJSONTyped,
  ListBuyerGiftFinderItemToJSON,
} from './ListBuyerGiftFinderItem.ts';
import {
  Pagination,
  PaginationFromJSON,
  PaginationFromJSONTyped,
  PaginationToJSON,
} from '../common/Pagination.ts';

/**
 * The canonical collection envelope. The array is ALWAYS under `data`, never under the noun — so one accessor works for every list endpoint.
 */
export interface ListBuyerGiftFinderResponse {
  /**
   * The rows.
   */
  data: Array<ListBuyerGiftFinderItem>;
  pagination?: Pagination;
  /**
   * Endpoint-specific extras that are NOT pagination — e.g. `pendingCents`, `basis`. Omitted when empty.
   */
  meta?: { [key: string]: object; };
}

export function ListBuyerGiftFinderResponseFromJSON(json: any): ListBuyerGiftFinderResponse {
  return ListBuyerGiftFinderResponseFromJSONTyped(json, false);
}

export function ListBuyerGiftFinderResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListBuyerGiftFinderResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'data': ((json['data'] as Array<any>).map(ListBuyerGiftFinderItemFromJSON)),
    'pagination': !exists(json, 'pagination') ? undefined : PaginationFromJSON(json['pagination']),
    'meta': !exists(json, 'meta') ? undefined : json['meta'],
  };
}

export function ListBuyerGiftFinderResponseToJSON(value?: ListBuyerGiftFinderResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'data': ((value.data as Array<any>).map(ListBuyerGiftFinderItemToJSON)),
    'pagination': PaginationToJSON(value.pagination),
    'meta': value.meta,
  };
}

