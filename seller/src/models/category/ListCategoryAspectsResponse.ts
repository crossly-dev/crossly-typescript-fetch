import { exists, mapValues } from '../../runtime.ts';
import {
  ListCategoryAspectsItem,
  ListCategoryAspectsItemFromJSON,
  ListCategoryAspectsItemFromJSONTyped,
  ListCategoryAspectsItemToJSON,
} from './ListCategoryAspectsItem.ts';
import {
  Pagination,
  PaginationFromJSON,
  PaginationFromJSONTyped,
  PaginationToJSON,
} from '../common/Pagination.ts';

/**
 * The canonical collection envelope. The array is ALWAYS under `data`, never under the noun — so one accessor works for every list endpoint.
 */
export interface ListCategoryAspectsResponse {
  /**
   * The rows.
   */
  data: Array<ListCategoryAspectsItem>;
  pagination?: Pagination;
  /**
   * Endpoint-specific extras that are NOT pagination — e.g. `pendingCents`, `basis`. Omitted when empty.
   */
  meta?: { [key: string]: object; };
}

export function ListCategoryAspectsResponseFromJSON(json: any): ListCategoryAspectsResponse {
  return ListCategoryAspectsResponseFromJSONTyped(json, false);
}

export function ListCategoryAspectsResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListCategoryAspectsResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'data': ((json['data'] as Array<any>).map(ListCategoryAspectsItemFromJSON)),
    'pagination': !exists(json, 'pagination') ? undefined : PaginationFromJSON(json['pagination']),
    'meta': !exists(json, 'meta') ? undefined : json['meta'],
  };
}

export function ListCategoryAspectsResponseToJSON(value?: ListCategoryAspectsResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'data': ((value.data as Array<any>).map(ListCategoryAspectsItemToJSON)),
    'pagination': PaginationToJSON(value.pagination),
    'meta': value.meta,
  };
}

