import { exists, mapValues } from '../../runtime.ts';
import {
  ListBuyerFeedbackPendingItem,
  ListBuyerFeedbackPendingItemFromJSON,
  ListBuyerFeedbackPendingItemFromJSONTyped,
  ListBuyerFeedbackPendingItemToJSON,
} from './ListBuyerFeedbackPendingItem.ts';
import {
  Pagination,
  PaginationFromJSON,
  PaginationFromJSONTyped,
  PaginationToJSON,
} from '../common/Pagination.ts';

/**
 * The canonical collection envelope. The array is ALWAYS under `data`, never under the noun — so one accessor works for every list endpoint.
 */
export interface ListBuyerFeedbackPendingResponse {
  /**
   * The rows.
   */
  data: Array<ListBuyerFeedbackPendingItem>;
  pagination?: Pagination;
  /**
   * Endpoint-specific extras that are NOT pagination — e.g. `pendingCents`, `basis`. Omitted when empty.
   */
  meta?: { [key: string]: object; };
}

export function ListBuyerFeedbackPendingResponseFromJSON(json: any): ListBuyerFeedbackPendingResponse {
  return ListBuyerFeedbackPendingResponseFromJSONTyped(json, false);
}

export function ListBuyerFeedbackPendingResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListBuyerFeedbackPendingResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'data': ((json['data'] as Array<any>).map(ListBuyerFeedbackPendingItemFromJSON)),
    'pagination': !exists(json, 'pagination') ? undefined : PaginationFromJSON(json['pagination']),
    'meta': !exists(json, 'meta') ? undefined : json['meta'],
  };
}

export function ListBuyerFeedbackPendingResponseToJSON(value?: ListBuyerFeedbackPendingResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'data': ((value.data as Array<any>).map(ListBuyerFeedbackPendingItemToJSON)),
    'pagination': PaginationToJSON(value.pagination),
    'meta': value.meta,
  };
}

