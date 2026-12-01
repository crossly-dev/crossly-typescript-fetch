import { exists, mapValues } from '../../runtime.ts';
import {
  ListStallListingSearchItem,
  ListStallListingSearchItemFromJSON,
  ListStallListingSearchItemFromJSONTyped,
  ListStallListingSearchItemToJSON,
} from './ListStallListingSearchItem.ts';
import {
  Pagination,
  PaginationFromJSON,
  PaginationFromJSONTyped,
  PaginationToJSON,
} from '../common/Pagination.ts';

/**
 * The canonical collection envelope. The array is ALWAYS under `data`, never under the noun — so one accessor works for every list endpoint.
 */
export interface ListStallListingSearchResponse {
  /**
   * The rows.
   */
  data: Array<ListStallListingSearchItem>;
  pagination?: Pagination;
  /**
   * Endpoint-specific extras that are NOT pagination — e.g. `pendingCents`, `basis`. Omitted when empty.
   */
  meta?: { [key: string]: object; };
}

export function ListStallListingSearchResponseFromJSON(json: any): ListStallListingSearchResponse {
  return ListStallListingSearchResponseFromJSONTyped(json, false);
}

export function ListStallListingSearchResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListStallListingSearchResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'data': ((json['data'] as Array<any>).map(ListStallListingSearchItemFromJSON)),
    'pagination': !exists(json, 'pagination') ? undefined : PaginationFromJSON(json['pagination']),
    'meta': !exists(json, 'meta') ? undefined : json['meta'],
  };
}

export function ListStallListingSearchResponseToJSON(value?: ListStallListingSearchResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'data': ((value.data as Array<any>).map(ListStallListingSearchItemToJSON)),
    'pagination': PaginationToJSON(value.pagination),
    'meta': value.meta,
  };
}

