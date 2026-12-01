import { exists, mapValues } from '../../runtime.ts';
import {
  ListCatalogMatchesItem,
  ListCatalogMatchesItemFromJSON,
  ListCatalogMatchesItemFromJSONTyped,
  ListCatalogMatchesItemToJSON,
} from './ListCatalogMatchesItem.ts';
import {
  Pagination,
  PaginationFromJSON,
  PaginationFromJSONTyped,
  PaginationToJSON,
} from '../common/Pagination.ts';

/**
 * The canonical collection envelope. The array is ALWAYS under `data`, never under the noun — so one accessor works for every list endpoint.
 */
export interface ListCatalogMatchesResponse {
  /**
   * The rows.
   */
  data: Array<ListCatalogMatchesItem>;
  pagination?: Pagination;
  /**
   * Endpoint-specific extras that are NOT pagination — e.g. `pendingCents`, `basis`. Omitted when empty.
   */
  meta?: { [key: string]: object; };
}

export function ListCatalogMatchesResponseFromJSON(json: any): ListCatalogMatchesResponse {
  return ListCatalogMatchesResponseFromJSONTyped(json, false);
}

export function ListCatalogMatchesResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListCatalogMatchesResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'data': ((json['data'] as Array<any>).map(ListCatalogMatchesItemFromJSON)),
    'pagination': !exists(json, 'pagination') ? undefined : PaginationFromJSON(json['pagination']),
    'meta': !exists(json, 'meta') ? undefined : json['meta'],
  };
}

export function ListCatalogMatchesResponseToJSON(value?: ListCatalogMatchesResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'data': ((value.data as Array<any>).map(ListCatalogMatchesItemToJSON)),
    'pagination': PaginationToJSON(value.pagination),
    'meta': value.meta,
  };
}

