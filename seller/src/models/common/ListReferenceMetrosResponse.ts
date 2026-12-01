import { exists, mapValues } from '../../runtime.ts';
import {
  ListReferenceMetrosItem,
  ListReferenceMetrosItemFromJSON,
  ListReferenceMetrosItemFromJSONTyped,
  ListReferenceMetrosItemToJSON,
} from './ListReferenceMetrosItem.ts';
import {
  Pagination,
  PaginationFromJSON,
  PaginationFromJSONTyped,
  PaginationToJSON,
} from './Pagination.ts';

/**
 * The canonical collection envelope. The array is ALWAYS under `data`, never under the noun — so one accessor works for every list endpoint.
 */
export interface ListReferenceMetrosResponse {
  /**
   * The rows.
   */
  data: Array<ListReferenceMetrosItem>;
  pagination?: Pagination;
  /**
   * Endpoint-specific extras that are NOT pagination — e.g. `pendingCents`, `basis`. Omitted when empty.
   */
  meta?: { [key: string]: object; };
}

export function ListReferenceMetrosResponseFromJSON(json: any): ListReferenceMetrosResponse {
  return ListReferenceMetrosResponseFromJSONTyped(json, false);
}

export function ListReferenceMetrosResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListReferenceMetrosResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'data': ((json['data'] as Array<any>).map(ListReferenceMetrosItemFromJSON)),
    'pagination': !exists(json, 'pagination') ? undefined : PaginationFromJSON(json['pagination']),
    'meta': !exists(json, 'meta') ? undefined : json['meta'],
  };
}

export function ListReferenceMetrosResponseToJSON(value?: ListReferenceMetrosResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'data': ((value.data as Array<any>).map(ListReferenceMetrosItemToJSON)),
    'pagination': PaginationToJSON(value.pagination),
    'meta': value.meta,
  };
}

