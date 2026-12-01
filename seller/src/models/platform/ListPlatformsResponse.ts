import { exists, mapValues } from '../../runtime.ts';
import {
  ListPlatformsItem,
  ListPlatformsItemFromJSON,
  ListPlatformsItemFromJSONTyped,
  ListPlatformsItemToJSON,
} from './ListPlatformsItem.ts';
import {
  Pagination,
  PaginationFromJSON,
  PaginationFromJSONTyped,
  PaginationToJSON,
} from '../common/Pagination.ts';

/**
 * The canonical collection envelope. The array is ALWAYS under `data`, never under the noun — so one accessor works for every list endpoint.
 */
export interface ListPlatformsResponse {
  /**
   * The rows.
   */
  data: Array<ListPlatformsItem>;
  pagination?: Pagination;
  /**
   * Endpoint-specific extras that are NOT pagination — e.g. `pendingCents`, `basis`. Omitted when empty.
   */
  meta?: { [key: string]: object; };
}

export function ListPlatformsResponseFromJSON(json: any): ListPlatformsResponse {
  return ListPlatformsResponseFromJSONTyped(json, false);
}

export function ListPlatformsResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListPlatformsResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'data': ((json['data'] as Array<any>).map(ListPlatformsItemFromJSON)),
    'pagination': !exists(json, 'pagination') ? undefined : PaginationFromJSON(json['pagination']),
    'meta': !exists(json, 'meta') ? undefined : json['meta'],
  };
}

export function ListPlatformsResponseToJSON(value?: ListPlatformsResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'data': ((value.data as Array<any>).map(ListPlatformsItemToJSON)),
    'pagination': PaginationToJSON(value.pagination),
    'meta': value.meta,
  };
}

