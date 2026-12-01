import { exists, mapValues } from '../../runtime.ts';
import {
  ListWorldStaffPostingsItem,
  ListWorldStaffPostingsItemFromJSON,
  ListWorldStaffPostingsItemFromJSONTyped,
  ListWorldStaffPostingsItemToJSON,
} from './ListWorldStaffPostingsItem.ts';
import {
  Pagination,
  PaginationFromJSON,
  PaginationFromJSONTyped,
  PaginationToJSON,
} from '../common/Pagination.ts';

/**
 * The canonical collection envelope. The array is ALWAYS under `data`, never under the noun — so one accessor works for every list endpoint.
 */
export interface ListWorldStaffPostingsResponse {
  /**
   * The rows.
   */
  data: Array<ListWorldStaffPostingsItem>;
  pagination?: Pagination;
  /**
   * Endpoint-specific extras that are NOT pagination — e.g. `pendingCents`, `basis`. Omitted when empty.
   */
  meta?: { [key: string]: object; };
}

export function ListWorldStaffPostingsResponseFromJSON(json: any): ListWorldStaffPostingsResponse {
  return ListWorldStaffPostingsResponseFromJSONTyped(json, false);
}

export function ListWorldStaffPostingsResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListWorldStaffPostingsResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'data': ((json['data'] as Array<any>).map(ListWorldStaffPostingsItemFromJSON)),
    'pagination': !exists(json, 'pagination') ? undefined : PaginationFromJSON(json['pagination']),
    'meta': !exists(json, 'meta') ? undefined : json['meta'],
  };
}

export function ListWorldStaffPostingsResponseToJSON(value?: ListWorldStaffPostingsResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'data': ((value.data as Array<any>).map(ListWorldStaffPostingsItemToJSON)),
    'pagination': PaginationToJSON(value.pagination),
    'meta': value.meta,
  };
}

