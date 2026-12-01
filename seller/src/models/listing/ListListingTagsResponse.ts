import { exists, mapValues } from '../../runtime.ts';
import {
  ListListingTagsItem,
  ListListingTagsItemFromJSON,
  ListListingTagsItemFromJSONTyped,
  ListListingTagsItemToJSON,
} from './ListListingTagsItem.ts';
import {
  Pagination,
  PaginationFromJSON,
  PaginationFromJSONTyped,
  PaginationToJSON,
} from '../common/Pagination.ts';

/**
 * The canonical collection envelope. The array is ALWAYS under `data`, never under the noun — so one accessor works for every list endpoint.
 */
export interface ListListingTagsResponse {
  /**
   * The rows.
   */
  data: Array<ListListingTagsItem>;
  pagination?: Pagination;
  /**
   * Endpoint-specific extras that are NOT pagination — e.g. `pendingCents`, `basis`. Omitted when empty.
   */
  meta?: { [key: string]: object; };
}

export function ListListingTagsResponseFromJSON(json: any): ListListingTagsResponse {
  return ListListingTagsResponseFromJSONTyped(json, false);
}

export function ListListingTagsResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListListingTagsResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'data': ((json['data'] as Array<any>).map(ListListingTagsItemFromJSON)),
    'pagination': !exists(json, 'pagination') ? undefined : PaginationFromJSON(json['pagination']),
    'meta': !exists(json, 'meta') ? undefined : json['meta'],
  };
}

export function ListListingTagsResponseToJSON(value?: ListListingTagsResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'data': ((value.data as Array<any>).map(ListListingTagsItemToJSON)),
    'pagination': PaginationToJSON(value.pagination),
    'meta': value.meta,
  };
}

