import { exists, mapValues } from '../../runtime.ts';
import {
  ListCategorySearchItem,
  ListCategorySearchItemFromJSON,
  ListCategorySearchItemFromJSONTyped,
  ListCategorySearchItemToJSON,
} from './ListCategorySearchItem.ts';
import {
  Pagination,
  PaginationFromJSON,
  PaginationFromJSONTyped,
  PaginationToJSON,
} from '../common/Pagination.ts';

/**
 * The canonical collection envelope. The array is ALWAYS under `data`, never under the noun — so one accessor works for every list endpoint.
 */
export interface ListCategorySearchResponse {
  /**
   * The rows.
   */
  data: Array<ListCategorySearchItem>;
  pagination?: Pagination;
  /**
   * Endpoint-specific extras that are NOT pagination — e.g. `pendingCents`, `basis`. Omitted when empty.
   */
  meta?: { [key: string]: object; };
}

export function ListCategorySearchResponseFromJSON(json: any): ListCategorySearchResponse {
  return ListCategorySearchResponseFromJSONTyped(json, false);
}

export function ListCategorySearchResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListCategorySearchResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'data': ((json['data'] as Array<any>).map(ListCategorySearchItemFromJSON)),
    'pagination': !exists(json, 'pagination') ? undefined : PaginationFromJSON(json['pagination']),
    'meta': !exists(json, 'meta') ? undefined : json['meta'],
  };
}

export function ListCategorySearchResponseToJSON(value?: ListCategorySearchResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'data': ((value.data as Array<any>).map(ListCategorySearchItemToJSON)),
    'pagination': PaginationToJSON(value.pagination),
    'meta': value.meta,
  };
}

