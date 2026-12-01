import { exists, mapValues } from '../../runtime.ts';
import {
  ListListingsItem,
  ListListingsItemFromJSON,
  ListListingsItemFromJSONTyped,
  ListListingsItemToJSON,
} from './ListListingsItem.ts';
import {
  Pagination,
  PaginationFromJSON,
  PaginationFromJSONTyped,
  PaginationToJSON,
} from '../common/Pagination.ts';

/**
 * The canonical collection envelope. The array is ALWAYS under `data`, never under the noun — so one accessor works for every list endpoint.
 */
export interface ListListingsResponse {
  /**
   * The rows.
   */
  data: Array<ListListingsItem>;
  pagination?: Pagination;
  /**
   * Endpoint-specific extras that are NOT pagination — e.g. `pendingCents`, `basis`. Omitted when empty.
   */
  meta?: { [key: string]: object; };
}

export function ListListingsResponseFromJSON(json: any): ListListingsResponse {
  return ListListingsResponseFromJSONTyped(json, false);
}

export function ListListingsResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListListingsResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'data': ((json['data'] as Array<any>).map(ListListingsItemFromJSON)),
    'pagination': !exists(json, 'pagination') ? undefined : PaginationFromJSON(json['pagination']),
    'meta': !exists(json, 'meta') ? undefined : json['meta'],
  };
}

export function ListListingsResponseToJSON(value?: ListListingsResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'data': ((value.data as Array<any>).map(ListListingsItemToJSON)),
    'pagination': PaginationToJSON(value.pagination),
    'meta': value.meta,
  };
}

