import { exists, mapValues } from '../../runtime.ts';
import {
  ListSponsoredAdBillingHistoryItem,
  ListSponsoredAdBillingHistoryItemFromJSON,
  ListSponsoredAdBillingHistoryItemFromJSONTyped,
  ListSponsoredAdBillingHistoryItemToJSON,
} from './ListSponsoredAdBillingHistoryItem.ts';
import {
  Pagination,
  PaginationFromJSON,
  PaginationFromJSONTyped,
  PaginationToJSON,
} from '../common/Pagination.ts';

/**
 * The canonical collection envelope. The array is ALWAYS under `data`, never under the noun — so one accessor works for every list endpoint.
 */
export interface ListSponsoredAdBillingHistoryResponse {
  /**
   * The rows.
   */
  data: Array<ListSponsoredAdBillingHistoryItem>;
  pagination?: Pagination;
  /**
   * Endpoint-specific extras that are NOT pagination — e.g. `pendingCents`, `basis`. Omitted when empty.
   */
  meta?: { [key: string]: object; };
}

export function ListSponsoredAdBillingHistoryResponseFromJSON(json: any): ListSponsoredAdBillingHistoryResponse {
  return ListSponsoredAdBillingHistoryResponseFromJSONTyped(json, false);
}

export function ListSponsoredAdBillingHistoryResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListSponsoredAdBillingHistoryResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'data': ((json['data'] as Array<any>).map(ListSponsoredAdBillingHistoryItemFromJSON)),
    'pagination': !exists(json, 'pagination') ? undefined : PaginationFromJSON(json['pagination']),
    'meta': !exists(json, 'meta') ? undefined : json['meta'],
  };
}

export function ListSponsoredAdBillingHistoryResponseToJSON(value?: ListSponsoredAdBillingHistoryResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'data': ((value.data as Array<any>).map(ListSponsoredAdBillingHistoryItemToJSON)),
    'pagination': PaginationToJSON(value.pagination),
    'meta': value.meta,
  };
}

