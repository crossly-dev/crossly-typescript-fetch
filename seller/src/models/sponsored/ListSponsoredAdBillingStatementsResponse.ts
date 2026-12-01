import { exists, mapValues } from '../../runtime.ts';
import {
  ListSponsoredAdBillingStatementsItem,
  ListSponsoredAdBillingStatementsItemFromJSON,
  ListSponsoredAdBillingStatementsItemFromJSONTyped,
  ListSponsoredAdBillingStatementsItemToJSON,
} from './ListSponsoredAdBillingStatementsItem.ts';
import {
  Pagination,
  PaginationFromJSON,
  PaginationFromJSONTyped,
  PaginationToJSON,
} from '../common/Pagination.ts';

/**
 * The canonical collection envelope. The array is ALWAYS under `data`, never under the noun — so one accessor works for every list endpoint.
 */
export interface ListSponsoredAdBillingStatementsResponse {
  /**
   * The rows.
   */
  data: Array<ListSponsoredAdBillingStatementsItem>;
  pagination?: Pagination;
  /**
   * Endpoint-specific extras that are NOT pagination — e.g. `pendingCents`, `basis`. Omitted when empty.
   */
  meta?: { [key: string]: object; };
}

export function ListSponsoredAdBillingStatementsResponseFromJSON(json: any): ListSponsoredAdBillingStatementsResponse {
  return ListSponsoredAdBillingStatementsResponseFromJSONTyped(json, false);
}

export function ListSponsoredAdBillingStatementsResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListSponsoredAdBillingStatementsResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'data': ((json['data'] as Array<any>).map(ListSponsoredAdBillingStatementsItemFromJSON)),
    'pagination': !exists(json, 'pagination') ? undefined : PaginationFromJSON(json['pagination']),
    'meta': !exists(json, 'meta') ? undefined : json['meta'],
  };
}

export function ListSponsoredAdBillingStatementsResponseToJSON(value?: ListSponsoredAdBillingStatementsResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'data': ((value.data as Array<any>).map(ListSponsoredAdBillingStatementsItemToJSON)),
    'pagination': PaginationToJSON(value.pagination),
    'meta': value.meta,
  };
}

