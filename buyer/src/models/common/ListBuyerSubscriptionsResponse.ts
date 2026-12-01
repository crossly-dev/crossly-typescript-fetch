import { exists, mapValues } from '../../runtime.ts';
import {
  ListBuyerSubscriptionsItem,
  ListBuyerSubscriptionsItemFromJSON,
  ListBuyerSubscriptionsItemFromJSONTyped,
  ListBuyerSubscriptionsItemToJSON,
} from './ListBuyerSubscriptionsItem.ts';
import {
  Pagination,
  PaginationFromJSON,
  PaginationFromJSONTyped,
  PaginationToJSON,
} from './Pagination.ts';

/**
 * The canonical collection envelope. The array is ALWAYS under `data`, never under the noun — so one accessor works for every list endpoint.
 */
export interface ListBuyerSubscriptionsResponse {
  /**
   * The rows.
   */
  data: Array<ListBuyerSubscriptionsItem>;
  pagination?: Pagination;
  /**
   * Endpoint-specific extras that are NOT pagination — e.g. `pendingCents`, `basis`. Omitted when empty.
   */
  meta?: { [key: string]: object; };
}

export function ListBuyerSubscriptionsResponseFromJSON(json: any): ListBuyerSubscriptionsResponse {
  return ListBuyerSubscriptionsResponseFromJSONTyped(json, false);
}

export function ListBuyerSubscriptionsResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListBuyerSubscriptionsResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'data': ((json['data'] as Array<any>).map(ListBuyerSubscriptionsItemFromJSON)),
    'pagination': !exists(json, 'pagination') ? undefined : PaginationFromJSON(json['pagination']),
    'meta': !exists(json, 'meta') ? undefined : json['meta'],
  };
}

export function ListBuyerSubscriptionsResponseToJSON(value?: ListBuyerSubscriptionsResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'data': ((value.data as Array<any>).map(ListBuyerSubscriptionsItemToJSON)),
    'pagination': PaginationToJSON(value.pagination),
    'meta': value.meta,
  };
}

