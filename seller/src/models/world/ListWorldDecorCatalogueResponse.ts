import { exists, mapValues } from '../../runtime.ts';
import {
  ListWorldDecorCatalogueItem,
  ListWorldDecorCatalogueItemFromJSON,
  ListWorldDecorCatalogueItemFromJSONTyped,
  ListWorldDecorCatalogueItemToJSON,
} from './ListWorldDecorCatalogueItem.ts';
import {
  Pagination,
  PaginationFromJSON,
  PaginationFromJSONTyped,
  PaginationToJSON,
} from '../common/Pagination.ts';

/**
 * The canonical collection envelope. The array is ALWAYS under `data`, never under the noun — so one accessor works for every list endpoint.
 */
export interface ListWorldDecorCatalogueResponse {
  /**
   * The rows.
   */
  data: Array<ListWorldDecorCatalogueItem>;
  pagination?: Pagination;
  /**
   * Endpoint-specific extras that are NOT pagination — e.g. `pendingCents`, `basis`. Omitted when empty.
   */
  meta?: { [key: string]: object; };
}

export function ListWorldDecorCatalogueResponseFromJSON(json: any): ListWorldDecorCatalogueResponse {
  return ListWorldDecorCatalogueResponseFromJSONTyped(json, false);
}

export function ListWorldDecorCatalogueResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListWorldDecorCatalogueResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'data': ((json['data'] as Array<any>).map(ListWorldDecorCatalogueItemFromJSON)),
    'pagination': !exists(json, 'pagination') ? undefined : PaginationFromJSON(json['pagination']),
    'meta': !exists(json, 'meta') ? undefined : json['meta'],
  };
}

export function ListWorldDecorCatalogueResponseToJSON(value?: ListWorldDecorCatalogueResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'data': ((value.data as Array<any>).map(ListWorldDecorCatalogueItemToJSON)),
    'pagination': PaginationToJSON(value.pagination),
    'meta': value.meta,
  };
}

