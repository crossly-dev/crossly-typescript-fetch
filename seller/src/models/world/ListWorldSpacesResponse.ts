import { exists, mapValues } from '../../runtime.ts';
import {
  ListWorldSpacesItem,
  ListWorldSpacesItemFromJSON,
  ListWorldSpacesItemFromJSONTyped,
  ListWorldSpacesItemToJSON,
} from './ListWorldSpacesItem.ts';
import {
  Pagination,
  PaginationFromJSON,
  PaginationFromJSONTyped,
  PaginationToJSON,
} from '../common/Pagination.ts';

/**
 * The canonical collection envelope. The array is ALWAYS under `data`, never under the noun — so one accessor works for every list endpoint.
 */
export interface ListWorldSpacesResponse {
  /**
   * The rows.
   */
  data: Array<ListWorldSpacesItem>;
  pagination?: Pagination;
  /**
   * Endpoint-specific extras that are NOT pagination — e.g. `pendingCents`, `basis`. Omitted when empty.
   */
  meta?: { [key: string]: object; };
}

export function ListWorldSpacesResponseFromJSON(json: any): ListWorldSpacesResponse {
  return ListWorldSpacesResponseFromJSONTyped(json, false);
}

export function ListWorldSpacesResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListWorldSpacesResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'data': ((json['data'] as Array<any>).map(ListWorldSpacesItemFromJSON)),
    'pagination': !exists(json, 'pagination') ? undefined : PaginationFromJSON(json['pagination']),
    'meta': !exists(json, 'meta') ? undefined : json['meta'],
  };
}

export function ListWorldSpacesResponseToJSON(value?: ListWorldSpacesResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'data': ((value.data as Array<any>).map(ListWorldSpacesItemToJSON)),
    'pagination': PaginationToJSON(value.pagination),
    'meta': value.meta,
  };
}

