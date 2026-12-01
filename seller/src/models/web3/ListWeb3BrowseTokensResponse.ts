import { exists, mapValues } from '../../runtime.ts';
import {
  ListWeb3BrowseTokensItem,
  ListWeb3BrowseTokensItemFromJSON,
  ListWeb3BrowseTokensItemFromJSONTyped,
  ListWeb3BrowseTokensItemToJSON,
} from './ListWeb3BrowseTokensItem.ts';
import {
  Pagination,
  PaginationFromJSON,
  PaginationFromJSONTyped,
  PaginationToJSON,
} from '../common/Pagination.ts';

/**
 * The canonical collection envelope. The array is ALWAYS under `data`, never under the noun — so one accessor works for every list endpoint.
 */
export interface ListWeb3BrowseTokensResponse {
  /**
   * The rows.
   */
  data: Array<ListWeb3BrowseTokensItem>;
  pagination?: Pagination;
  /**
   * Endpoint-specific extras that are NOT pagination — e.g. `pendingCents`, `basis`. Omitted when empty.
   */
  meta?: { [key: string]: object; };
}

export function ListWeb3BrowseTokensResponseFromJSON(json: any): ListWeb3BrowseTokensResponse {
  return ListWeb3BrowseTokensResponseFromJSONTyped(json, false);
}

export function ListWeb3BrowseTokensResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListWeb3BrowseTokensResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'data': ((json['data'] as Array<any>).map(ListWeb3BrowseTokensItemFromJSON)),
    'pagination': !exists(json, 'pagination') ? undefined : PaginationFromJSON(json['pagination']),
    'meta': !exists(json, 'meta') ? undefined : json['meta'],
  };
}

export function ListWeb3BrowseTokensResponseToJSON(value?: ListWeb3BrowseTokensResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'data': ((value.data as Array<any>).map(ListWeb3BrowseTokensItemToJSON)),
    'pagination': PaginationToJSON(value.pagination),
    'meta': value.meta,
  };
}

