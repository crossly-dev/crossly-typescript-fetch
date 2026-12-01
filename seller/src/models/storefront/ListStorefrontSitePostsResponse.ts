import { exists, mapValues } from '../../runtime.ts';
import {
  ListStorefrontSitePostsItem,
  ListStorefrontSitePostsItemFromJSON,
  ListStorefrontSitePostsItemFromJSONTyped,
  ListStorefrontSitePostsItemToJSON,
} from './ListStorefrontSitePostsItem.ts';
import {
  Pagination,
  PaginationFromJSON,
  PaginationFromJSONTyped,
  PaginationToJSON,
} from '../common/Pagination.ts';

/**
 * The canonical collection envelope. The array is ALWAYS under `data`, never under the noun — so one accessor works for every list endpoint.
 */
export interface ListStorefrontSitePostsResponse {
  /**
   * The rows.
   */
  data: Array<ListStorefrontSitePostsItem>;
  pagination?: Pagination;
  /**
   * Endpoint-specific extras that are NOT pagination — e.g. `pendingCents`, `basis`. Omitted when empty.
   */
  meta?: { [key: string]: object; };
}

export function ListStorefrontSitePostsResponseFromJSON(json: any): ListStorefrontSitePostsResponse {
  return ListStorefrontSitePostsResponseFromJSONTyped(json, false);
}

export function ListStorefrontSitePostsResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListStorefrontSitePostsResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'data': ((json['data'] as Array<any>).map(ListStorefrontSitePostsItemFromJSON)),
    'pagination': !exists(json, 'pagination') ? undefined : PaginationFromJSON(json['pagination']),
    'meta': !exists(json, 'meta') ? undefined : json['meta'],
  };
}

export function ListStorefrontSitePostsResponseToJSON(value?: ListStorefrontSitePostsResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'data': ((value.data as Array<any>).map(ListStorefrontSitePostsItemToJSON)),
    'pagination': PaginationToJSON(value.pagination),
    'meta': value.meta,
  };
}

