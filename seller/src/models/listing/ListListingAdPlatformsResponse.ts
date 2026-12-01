import { exists, mapValues } from '../../runtime.ts';
import {
  ListListingAdPlatformsItem,
  ListListingAdPlatformsItemFromJSON,
  ListListingAdPlatformsItemFromJSONTyped,
  ListListingAdPlatformsItemToJSON,
} from './ListListingAdPlatformsItem.ts';
import {
  Pagination,
  PaginationFromJSON,
  PaginationFromJSONTyped,
  PaginationToJSON,
} from '../common/Pagination.ts';

/**
 * The canonical collection envelope. The array is ALWAYS under `data`, never under the noun — so one accessor works for every list endpoint.
 */
export interface ListListingAdPlatformsResponse {
  /**
   * The rows.
   */
  data: Array<ListListingAdPlatformsItem>;
  pagination?: Pagination;
  /**
   * Endpoint-specific extras that are NOT pagination — e.g. `pendingCents`, `basis`. Omitted when empty.
   */
  meta?: { [key: string]: object; };
}

export function ListListingAdPlatformsResponseFromJSON(json: any): ListListingAdPlatformsResponse {
  return ListListingAdPlatformsResponseFromJSONTyped(json, false);
}

export function ListListingAdPlatformsResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListListingAdPlatformsResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'data': ((json['data'] as Array<any>).map(ListListingAdPlatformsItemFromJSON)),
    'pagination': !exists(json, 'pagination') ? undefined : PaginationFromJSON(json['pagination']),
    'meta': !exists(json, 'meta') ? undefined : json['meta'],
  };
}

export function ListListingAdPlatformsResponseToJSON(value?: ListListingAdPlatformsResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'data': ((value.data as Array<any>).map(ListListingAdPlatformsItemToJSON)),
    'pagination': PaginationToJSON(value.pagination),
    'meta': value.meta,
  };
}

