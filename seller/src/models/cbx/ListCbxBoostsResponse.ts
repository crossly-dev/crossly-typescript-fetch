import { exists, mapValues } from '../../runtime.ts';
import {
  ListCbxBoostsItem,
  ListCbxBoostsItemFromJSON,
  ListCbxBoostsItemFromJSONTyped,
  ListCbxBoostsItemToJSON,
} from './ListCbxBoostsItem.ts';
import {
  Pagination,
  PaginationFromJSON,
  PaginationFromJSONTyped,
  PaginationToJSON,
} from '../common/Pagination.ts';

/**
 * The canonical collection envelope. The array is ALWAYS under `data`, never under the noun — so one accessor works for every list endpoint.
 */
export interface ListCbxBoostsResponse {
  /**
   * The rows.
   */
  data: Array<ListCbxBoostsItem>;
  pagination?: Pagination;
  /**
   * Endpoint-specific extras that are NOT pagination — e.g. `pendingCents`, `basis`. Omitted when empty.
   */
  meta?: { [key: string]: object; };
}

export function ListCbxBoostsResponseFromJSON(json: any): ListCbxBoostsResponse {
  return ListCbxBoostsResponseFromJSONTyped(json, false);
}

export function ListCbxBoostsResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListCbxBoostsResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'data': ((json['data'] as Array<any>).map(ListCbxBoostsItemFromJSON)),
    'pagination': !exists(json, 'pagination') ? undefined : PaginationFromJSON(json['pagination']),
    'meta': !exists(json, 'meta') ? undefined : json['meta'],
  };
}

export function ListCbxBoostsResponseToJSON(value?: ListCbxBoostsResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'data': ((value.data as Array<any>).map(ListCbxBoostsItemToJSON)),
    'pagination': PaginationToJSON(value.pagination),
    'meta': value.meta,
  };
}

