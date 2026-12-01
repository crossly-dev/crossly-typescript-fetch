import { exists, mapValues } from '../../runtime.ts';
import {
  ListWorldPlaceCollectionsItem,
  ListWorldPlaceCollectionsItemFromJSON,
  ListWorldPlaceCollectionsItemFromJSONTyped,
  ListWorldPlaceCollectionsItemToJSON,
} from './ListWorldPlaceCollectionsItem.ts';
import {
  Pagination,
  PaginationFromJSON,
  PaginationFromJSONTyped,
  PaginationToJSON,
} from '../common/Pagination.ts';

/**
 * The canonical collection envelope. The array is ALWAYS under `data`, never under the noun — so one accessor works for every list endpoint.
 */
export interface ListWorldPlaceCollectionsResponse {
  /**
   * The rows.
   */
  data: Array<ListWorldPlaceCollectionsItem>;
  pagination?: Pagination;
  /**
   * Endpoint-specific extras that are NOT pagination — e.g. `pendingCents`, `basis`. Omitted when empty.
   */
  meta?: { [key: string]: object; };
}

export function ListWorldPlaceCollectionsResponseFromJSON(json: any): ListWorldPlaceCollectionsResponse {
  return ListWorldPlaceCollectionsResponseFromJSONTyped(json, false);
}

export function ListWorldPlaceCollectionsResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListWorldPlaceCollectionsResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'data': ((json['data'] as Array<any>).map(ListWorldPlaceCollectionsItemFromJSON)),
    'pagination': !exists(json, 'pagination') ? undefined : PaginationFromJSON(json['pagination']),
    'meta': !exists(json, 'meta') ? undefined : json['meta'],
  };
}

export function ListWorldPlaceCollectionsResponseToJSON(value?: ListWorldPlaceCollectionsResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'data': ((value.data as Array<any>).map(ListWorldPlaceCollectionsItemToJSON)),
    'pagination': PaginationToJSON(value.pagination),
    'meta': value.meta,
  };
}

