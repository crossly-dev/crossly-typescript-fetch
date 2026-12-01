import { exists, mapValues } from '../../runtime.ts';
import {
  ListStorefrontSiteVersionsItem,
  ListStorefrontSiteVersionsItemFromJSON,
  ListStorefrontSiteVersionsItemFromJSONTyped,
  ListStorefrontSiteVersionsItemToJSON,
} from './ListStorefrontSiteVersionsItem.ts';
import {
  Pagination,
  PaginationFromJSON,
  PaginationFromJSONTyped,
  PaginationToJSON,
} from '../common/Pagination.ts';

/**
 * The canonical collection envelope. The array is ALWAYS under `data`, never under the noun — so one accessor works for every list endpoint.
 */
export interface ListStorefrontSiteVersionsResponse {
  /**
   * The rows.
   */
  data: Array<ListStorefrontSiteVersionsItem>;
  pagination?: Pagination;
  /**
   * Endpoint-specific extras that are NOT pagination — e.g. `pendingCents`, `basis`. Omitted when empty.
   */
  meta?: { [key: string]: object; };
}

export function ListStorefrontSiteVersionsResponseFromJSON(json: any): ListStorefrontSiteVersionsResponse {
  return ListStorefrontSiteVersionsResponseFromJSONTyped(json, false);
}

export function ListStorefrontSiteVersionsResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListStorefrontSiteVersionsResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'data': ((json['data'] as Array<any>).map(ListStorefrontSiteVersionsItemFromJSON)),
    'pagination': !exists(json, 'pagination') ? undefined : PaginationFromJSON(json['pagination']),
    'meta': !exists(json, 'meta') ? undefined : json['meta'],
  };
}

export function ListStorefrontSiteVersionsResponseToJSON(value?: ListStorefrontSiteVersionsResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'data': ((value.data as Array<any>).map(ListStorefrontSiteVersionsItemToJSON)),
    'pagination': PaginationToJSON(value.pagination),
    'meta': value.meta,
  };
}

