import { exists, mapValues } from '../../runtime.ts';
import {
  ListListingRevisionsItem,
  ListListingRevisionsItemFromJSON,
  ListListingRevisionsItemFromJSONTyped,
  ListListingRevisionsItemToJSON,
} from './ListListingRevisionsItem.ts';
import {
  Pagination,
  PaginationFromJSON,
  PaginationFromJSONTyped,
  PaginationToJSON,
} from '../common/Pagination.ts';

/**
 * The canonical collection envelope. The array is ALWAYS under `data`, never under the noun — so one accessor works for every list endpoint.
 */
export interface ListListingRevisionsResponse {
  /**
   * The rows.
   */
  data: Array<ListListingRevisionsItem>;
  pagination?: Pagination;
  /**
   * Endpoint-specific extras that are NOT pagination — e.g. `pendingCents`, `basis`. Omitted when empty.
   */
  meta?: { [key: string]: object; };
}

export function ListListingRevisionsResponseFromJSON(json: any): ListListingRevisionsResponse {
  return ListListingRevisionsResponseFromJSONTyped(json, false);
}

export function ListListingRevisionsResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListListingRevisionsResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'data': ((json['data'] as Array<any>).map(ListListingRevisionsItemFromJSON)),
    'pagination': !exists(json, 'pagination') ? undefined : PaginationFromJSON(json['pagination']),
    'meta': !exists(json, 'meta') ? undefined : json['meta'],
  };
}

export function ListListingRevisionsResponseToJSON(value?: ListListingRevisionsResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'data': ((value.data as Array<any>).map(ListListingRevisionsItemToJSON)),
    'pagination': PaginationToJSON(value.pagination),
    'meta': value.meta,
  };
}

