import { exists, mapValues } from '../../runtime.ts';
import {
  ListMagicRecentItem,
  ListMagicRecentItemFromJSON,
  ListMagicRecentItemFromJSONTyped,
  ListMagicRecentItemToJSON,
} from './ListMagicRecentItem.ts';
import {
  Pagination,
  PaginationFromJSON,
  PaginationFromJSONTyped,
  PaginationToJSON,
} from '../common/Pagination.ts';

/**
 * The canonical collection envelope. The array is ALWAYS under `data`, never under the noun — so one accessor works for every list endpoint.
 */
export interface ListMagicRecentResponse {
  /**
   * The rows.
   */
  data: Array<ListMagicRecentItem>;
  pagination?: Pagination;
  /**
   * Endpoint-specific extras that are NOT pagination — e.g. `pendingCents`, `basis`. Omitted when empty.
   */
  meta?: { [key: string]: object; };
}

export function ListMagicRecentResponseFromJSON(json: any): ListMagicRecentResponse {
  return ListMagicRecentResponseFromJSONTyped(json, false);
}

export function ListMagicRecentResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListMagicRecentResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'data': ((json['data'] as Array<any>).map(ListMagicRecentItemFromJSON)),
    'pagination': !exists(json, 'pagination') ? undefined : PaginationFromJSON(json['pagination']),
    'meta': !exists(json, 'meta') ? undefined : json['meta'],
  };
}

export function ListMagicRecentResponseToJSON(value?: ListMagicRecentResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'data': ((value.data as Array<any>).map(ListMagicRecentItemToJSON)),
    'pagination': PaginationToJSON(value.pagination),
    'meta': value.meta,
  };
}

