import { exists, mapValues } from '../../runtime.ts';
import {
  GetListingAdListingItem,
  GetListingAdListingItemFromJSON,
  GetListingAdListingItemFromJSONTyped,
  GetListingAdListingItemToJSON,
} from './GetListingAdListingItem.ts';
import {
  Pagination,
  PaginationFromJSON,
  PaginationFromJSONTyped,
  PaginationToJSON,
} from '../common/Pagination.ts';

/**
 * The canonical collection envelope. The array is ALWAYS under `data`, never under the noun — so one accessor works for every list endpoint.
 */
export interface GetListingAdListingResponse {
  /**
   * The rows.
   */
  data: Array<GetListingAdListingItem>;
  pagination?: Pagination;
  /**
   * Endpoint-specific extras that are NOT pagination — e.g. `pendingCents`, `basis`. Omitted when empty.
   */
  meta?: { [key: string]: object; };
}

export function GetListingAdListingResponseFromJSON(json: any): GetListingAdListingResponse {
  return GetListingAdListingResponseFromJSONTyped(json, false);
}

export function GetListingAdListingResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetListingAdListingResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'data': ((json['data'] as Array<any>).map(GetListingAdListingItemFromJSON)),
    'pagination': !exists(json, 'pagination') ? undefined : PaginationFromJSON(json['pagination']),
    'meta': !exists(json, 'meta') ? undefined : json['meta'],
  };
}

export function GetListingAdListingResponseToJSON(value?: GetListingAdListingResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'data': ((value.data as Array<any>).map(GetListingAdListingItemToJSON)),
    'pagination': PaginationToJSON(value.pagination),
    'meta': value.meta,
  };
}

