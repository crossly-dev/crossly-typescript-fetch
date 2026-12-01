import { exists, mapValues } from '../../runtime.ts';
import {
  ListCreatorReviewsItem,
  ListCreatorReviewsItemFromJSON,
  ListCreatorReviewsItemFromJSONTyped,
  ListCreatorReviewsItemToJSON,
} from './ListCreatorReviewsItem.ts';
import {
  Pagination,
  PaginationFromJSON,
  PaginationFromJSONTyped,
  PaginationToJSON,
} from '../common/Pagination.ts';

/**
 * The canonical collection envelope. The array is ALWAYS under `data`, never under the noun — so one accessor works for every list endpoint.
 */
export interface ListCreatorReviewsResponse {
  /**
   * The rows.
   */
  data: Array<ListCreatorReviewsItem>;
  pagination?: Pagination;
  /**
   * Endpoint-specific extras that are NOT pagination — e.g. `pendingCents`, `basis`. Omitted when empty.
   */
  meta?: { [key: string]: object; };
}

export function ListCreatorReviewsResponseFromJSON(json: any): ListCreatorReviewsResponse {
  return ListCreatorReviewsResponseFromJSONTyped(json, false);
}

export function ListCreatorReviewsResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListCreatorReviewsResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'data': ((json['data'] as Array<any>).map(ListCreatorReviewsItemFromJSON)),
    'pagination': !exists(json, 'pagination') ? undefined : PaginationFromJSON(json['pagination']),
    'meta': !exists(json, 'meta') ? undefined : json['meta'],
  };
}

export function ListCreatorReviewsResponseToJSON(value?: ListCreatorReviewsResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'data': ((value.data as Array<any>).map(ListCreatorReviewsItemToJSON)),
    'pagination': PaginationToJSON(value.pagination),
    'meta': value.meta,
  };
}

