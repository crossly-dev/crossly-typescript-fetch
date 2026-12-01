import { exists, mapValues } from '../../runtime.ts';
import {
  ListListingChangeSetsItem,
  ListListingChangeSetsItemFromJSON,
  ListListingChangeSetsItemFromJSONTyped,
  ListListingChangeSetsItemToJSON,
} from './ListListingChangeSetsItem.ts';
import {
  Pagination,
  PaginationFromJSON,
  PaginationFromJSONTyped,
  PaginationToJSON,
} from '../common/Pagination.ts';

/**
 * The canonical collection envelope. The array is ALWAYS under `data`, never under the noun — so one accessor works for every list endpoint.
 */
export interface ListListingChangeSetsResponse {
  /**
   * The rows.
   */
  data: Array<ListListingChangeSetsItem>;
  pagination?: Pagination;
  /**
   * Endpoint-specific extras that are NOT pagination — e.g. `pendingCents`, `basis`. Omitted when empty.
   */
  meta?: { [key: string]: object; };
}

export function ListListingChangeSetsResponseFromJSON(json: any): ListListingChangeSetsResponse {
  return ListListingChangeSetsResponseFromJSONTyped(json, false);
}

export function ListListingChangeSetsResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListListingChangeSetsResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'data': ((json['data'] as Array<any>).map(ListListingChangeSetsItemFromJSON)),
    'pagination': !exists(json, 'pagination') ? undefined : PaginationFromJSON(json['pagination']),
    'meta': !exists(json, 'meta') ? undefined : json['meta'],
  };
}

export function ListListingChangeSetsResponseToJSON(value?: ListListingChangeSetsResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'data': ((value.data as Array<any>).map(ListListingChangeSetsItemToJSON)),
    'pagination': PaginationToJSON(value.pagination),
    'meta': value.meta,
  };
}

