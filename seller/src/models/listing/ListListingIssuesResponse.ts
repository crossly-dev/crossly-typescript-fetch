import { exists, mapValues } from '../../runtime.ts';
import {
  ListListingIssuesItem,
  ListListingIssuesItemFromJSON,
  ListListingIssuesItemFromJSONTyped,
  ListListingIssuesItemToJSON,
} from './ListListingIssuesItem.ts';
import {
  Pagination,
  PaginationFromJSON,
  PaginationFromJSONTyped,
  PaginationToJSON,
} from '../common/Pagination.ts';

/**
 * The canonical collection envelope. The array is ALWAYS under `data`, never under the noun — so one accessor works for every list endpoint.
 */
export interface ListListingIssuesResponse {
  /**
   * The rows.
   */
  data: Array<ListListingIssuesItem>;
  pagination?: Pagination;
  /**
   * Endpoint-specific extras that are NOT pagination — e.g. `pendingCents`, `basis`. Omitted when empty.
   */
  meta?: { [key: string]: object; };
}

export function ListListingIssuesResponseFromJSON(json: any): ListListingIssuesResponse {
  return ListListingIssuesResponseFromJSONTyped(json, false);
}

export function ListListingIssuesResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListListingIssuesResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'data': ((json['data'] as Array<any>).map(ListListingIssuesItemFromJSON)),
    'pagination': !exists(json, 'pagination') ? undefined : PaginationFromJSON(json['pagination']),
    'meta': !exists(json, 'meta') ? undefined : json['meta'],
  };
}

export function ListListingIssuesResponseToJSON(value?: ListListingIssuesResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'data': ((value.data as Array<any>).map(ListListingIssuesItemToJSON)),
    'pagination': PaginationToJSON(value.pagination),
    'meta': value.meta,
  };
}

