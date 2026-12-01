import { exists, mapValues } from '../../runtime.ts';
import {
  ListWeb3BrowseCollectionsItem,
  ListWeb3BrowseCollectionsItemFromJSON,
  ListWeb3BrowseCollectionsItemFromJSONTyped,
  ListWeb3BrowseCollectionsItemToJSON,
} from './ListWeb3BrowseCollectionsItem.ts';
import {
  Pagination,
  PaginationFromJSON,
  PaginationFromJSONTyped,
  PaginationToJSON,
} from '../common/Pagination.ts';

/**
 * The canonical collection envelope. The array is ALWAYS under `data`, never under the noun — so one accessor works for every list endpoint.
 */
export interface ListWeb3BrowseCollectionsResponse {
  /**
   * The rows.
   */
  data: Array<ListWeb3BrowseCollectionsItem>;
  pagination?: Pagination;
  /**
   * Endpoint-specific extras that are NOT pagination — e.g. `pendingCents`, `basis`. Omitted when empty.
   */
  meta?: { [key: string]: object; };
}

export function ListWeb3BrowseCollectionsResponseFromJSON(json: any): ListWeb3BrowseCollectionsResponse {
  return ListWeb3BrowseCollectionsResponseFromJSONTyped(json, false);
}

export function ListWeb3BrowseCollectionsResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListWeb3BrowseCollectionsResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'data': ((json['data'] as Array<any>).map(ListWeb3BrowseCollectionsItemFromJSON)),
    'pagination': !exists(json, 'pagination') ? undefined : PaginationFromJSON(json['pagination']),
    'meta': !exists(json, 'meta') ? undefined : json['meta'],
  };
}

export function ListWeb3BrowseCollectionsResponseToJSON(value?: ListWeb3BrowseCollectionsResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'data': ((value.data as Array<any>).map(ListWeb3BrowseCollectionsItemToJSON)),
    'pagination': PaginationToJSON(value.pagination),
    'meta': value.meta,
  };
}

