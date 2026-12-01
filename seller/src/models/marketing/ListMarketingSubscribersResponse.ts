import { exists, mapValues } from '../../runtime.ts';
import {
  ListMarketingSubscribersItem,
  ListMarketingSubscribersItemFromJSON,
  ListMarketingSubscribersItemFromJSONTyped,
  ListMarketingSubscribersItemToJSON,
} from './ListMarketingSubscribersItem.ts';
import {
  Pagination,
  PaginationFromJSON,
  PaginationFromJSONTyped,
  PaginationToJSON,
} from '../common/Pagination.ts';

/**
 * The canonical collection envelope. The array is ALWAYS under `data`, never under the noun — so one accessor works for every list endpoint.
 */
export interface ListMarketingSubscribersResponse {
  /**
   * The rows.
   */
  data: Array<ListMarketingSubscribersItem>;
  pagination?: Pagination;
  /**
   * Endpoint-specific extras that are NOT pagination — e.g. `pendingCents`, `basis`. Omitted when empty.
   */
  meta?: { [key: string]: object; };
}

export function ListMarketingSubscribersResponseFromJSON(json: any): ListMarketingSubscribersResponse {
  return ListMarketingSubscribersResponseFromJSONTyped(json, false);
}

export function ListMarketingSubscribersResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListMarketingSubscribersResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'data': ((json['data'] as Array<any>).map(ListMarketingSubscribersItemFromJSON)),
    'pagination': !exists(json, 'pagination') ? undefined : PaginationFromJSON(json['pagination']),
    'meta': !exists(json, 'meta') ? undefined : json['meta'],
  };
}

export function ListMarketingSubscribersResponseToJSON(value?: ListMarketingSubscribersResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'data': ((value.data as Array<any>).map(ListMarketingSubscribersItemToJSON)),
    'pagination': PaginationToJSON(value.pagination),
    'meta': value.meta,
  };
}

