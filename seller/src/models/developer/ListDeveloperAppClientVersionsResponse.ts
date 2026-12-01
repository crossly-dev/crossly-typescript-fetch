import { exists, mapValues } from '../../runtime.ts';
import {
  ListDeveloperAppClientVersionsItem,
  ListDeveloperAppClientVersionsItemFromJSON,
  ListDeveloperAppClientVersionsItemFromJSONTyped,
  ListDeveloperAppClientVersionsItemToJSON,
} from './ListDeveloperAppClientVersionsItem.ts';
import {
  Pagination,
  PaginationFromJSON,
  PaginationFromJSONTyped,
  PaginationToJSON,
} from '../common/Pagination.ts';

/**
 * The canonical collection envelope. The array is ALWAYS under `data`, never under the noun — so one accessor works for every list endpoint.
 */
export interface ListDeveloperAppClientVersionsResponse {
  /**
   * The rows.
   */
  data: Array<ListDeveloperAppClientVersionsItem>;
  pagination?: Pagination;
  /**
   * Endpoint-specific extras that are NOT pagination — e.g. `pendingCents`, `basis`. Omitted when empty.
   */
  meta?: { [key: string]: object; };
}

export function ListDeveloperAppClientVersionsResponseFromJSON(json: any): ListDeveloperAppClientVersionsResponse {
  return ListDeveloperAppClientVersionsResponseFromJSONTyped(json, false);
}

export function ListDeveloperAppClientVersionsResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListDeveloperAppClientVersionsResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'data': ((json['data'] as Array<any>).map(ListDeveloperAppClientVersionsItemFromJSON)),
    'pagination': !exists(json, 'pagination') ? undefined : PaginationFromJSON(json['pagination']),
    'meta': !exists(json, 'meta') ? undefined : json['meta'],
  };
}

export function ListDeveloperAppClientVersionsResponseToJSON(value?: ListDeveloperAppClientVersionsResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'data': ((value.data as Array<any>).map(ListDeveloperAppClientVersionsItemToJSON)),
    'pagination': PaginationToJSON(value.pagination),
    'meta': value.meta,
  };
}

