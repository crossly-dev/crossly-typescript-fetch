import { exists, mapValues } from '../../runtime.ts';
import {
  ListBuyerFeedbackItem,
  ListBuyerFeedbackItemFromJSON,
  ListBuyerFeedbackItemFromJSONTyped,
  ListBuyerFeedbackItemToJSON,
} from './ListBuyerFeedbackItem.ts';
import {
  Pagination,
  PaginationFromJSON,
  PaginationFromJSONTyped,
  PaginationToJSON,
} from '../common/Pagination.ts';

/**
 * The canonical collection envelope. The array is ALWAYS under `data`, never under the noun — so one accessor works for every list endpoint.
 */
export interface ListBuyerFeedbackResponse {
  /**
   * The rows.
   */
  data: Array<ListBuyerFeedbackItem>;
  pagination?: Pagination;
  /**
   * Endpoint-specific extras that are NOT pagination — e.g. `pendingCents`, `basis`. Omitted when empty.
   */
  meta?: { [key: string]: object; };
}

export function ListBuyerFeedbackResponseFromJSON(json: any): ListBuyerFeedbackResponse {
  return ListBuyerFeedbackResponseFromJSONTyped(json, false);
}

export function ListBuyerFeedbackResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListBuyerFeedbackResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'data': ((json['data'] as Array<any>).map(ListBuyerFeedbackItemFromJSON)),
    'pagination': !exists(json, 'pagination') ? undefined : PaginationFromJSON(json['pagination']),
    'meta': !exists(json, 'meta') ? undefined : json['meta'],
  };
}

export function ListBuyerFeedbackResponseToJSON(value?: ListBuyerFeedbackResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'data': ((value.data as Array<any>).map(ListBuyerFeedbackItemToJSON)),
    'pagination': PaginationToJSON(value.pagination),
    'meta': value.meta,
  };
}

