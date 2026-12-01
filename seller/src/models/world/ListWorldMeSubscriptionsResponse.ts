import { exists, mapValues } from '../../runtime.ts';
import {
  ListWorldMeSubscriptionsItem,
  ListWorldMeSubscriptionsItemFromJSON,
  ListWorldMeSubscriptionsItemFromJSONTyped,
  ListWorldMeSubscriptionsItemToJSON,
} from './ListWorldMeSubscriptionsItem.ts';
import {
  Pagination,
  PaginationFromJSON,
  PaginationFromJSONTyped,
  PaginationToJSON,
} from '../common/Pagination.ts';

/**
 * The canonical collection envelope. The array is ALWAYS under `data`, never under the noun — so one accessor works for every list endpoint.
 */
export interface ListWorldMeSubscriptionsResponse {
  /**
   * The rows.
   */
  data: Array<ListWorldMeSubscriptionsItem>;
  pagination?: Pagination;
  /**
   * Endpoint-specific extras that are NOT pagination — e.g. `pendingCents`, `basis`. Omitted when empty.
   */
  meta?: { [key: string]: object; };
}

export function ListWorldMeSubscriptionsResponseFromJSON(json: any): ListWorldMeSubscriptionsResponse {
  return ListWorldMeSubscriptionsResponseFromJSONTyped(json, false);
}

export function ListWorldMeSubscriptionsResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListWorldMeSubscriptionsResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'data': ((json['data'] as Array<any>).map(ListWorldMeSubscriptionsItemFromJSON)),
    'pagination': !exists(json, 'pagination') ? undefined : PaginationFromJSON(json['pagination']),
    'meta': !exists(json, 'meta') ? undefined : json['meta'],
  };
}

export function ListWorldMeSubscriptionsResponseToJSON(value?: ListWorldMeSubscriptionsResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'data': ((value.data as Array<any>).map(ListWorldMeSubscriptionsItemToJSON)),
    'pagination': PaginationToJSON(value.pagination),
    'meta': value.meta,
  };
}

