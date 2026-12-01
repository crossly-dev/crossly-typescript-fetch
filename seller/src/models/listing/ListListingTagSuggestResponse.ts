import { exists, mapValues } from '../../runtime.ts';
import {
  ListListingTagSuggestItem,
  ListListingTagSuggestItemFromJSON,
  ListListingTagSuggestItemFromJSONTyped,
  ListListingTagSuggestItemToJSON,
} from './ListListingTagSuggestItem.ts';
import {
  Pagination,
  PaginationFromJSON,
  PaginationFromJSONTyped,
  PaginationToJSON,
} from '../common/Pagination.ts';

/**
 * The canonical collection envelope. The array is ALWAYS under `data`, never under the noun — so one accessor works for every list endpoint.
 */
export interface ListListingTagSuggestResponse {
  /**
   * The rows.
   */
  data: Array<ListListingTagSuggestItem>;
  pagination?: Pagination;
  /**
   * Endpoint-specific extras that are NOT pagination — e.g. `pendingCents`, `basis`. Omitted when empty.
   */
  meta?: { [key: string]: object; };
}

export function ListListingTagSuggestResponseFromJSON(json: any): ListListingTagSuggestResponse {
  return ListListingTagSuggestResponseFromJSONTyped(json, false);
}

export function ListListingTagSuggestResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListListingTagSuggestResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'data': ((json['data'] as Array<any>).map(ListListingTagSuggestItemFromJSON)),
    'pagination': !exists(json, 'pagination') ? undefined : PaginationFromJSON(json['pagination']),
    'meta': !exists(json, 'meta') ? undefined : json['meta'],
  };
}

export function ListListingTagSuggestResponseToJSON(value?: ListListingTagSuggestResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'data': ((value.data as Array<any>).map(ListListingTagSuggestItemToJSON)),
    'pagination': PaginationToJSON(value.pagination),
    'meta': value.meta,
  };
}

