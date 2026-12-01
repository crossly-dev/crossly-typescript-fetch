import { exists, mapValues } from '../../runtime.ts';
import {
  ListPatItem,
  ListPatItemFromJSON,
  ListPatItemFromJSONTyped,
  ListPatItemToJSON,
} from './ListPatItem.ts';
import {
  Pagination,
  PaginationFromJSON,
  PaginationFromJSONTyped,
  PaginationToJSON,
} from './Pagination.ts';

/**
 * The canonical collection envelope. The array is ALWAYS under `data`, never under the noun — so one accessor works for every list endpoint.
 */
export interface ListPatResponse {
  /**
   * The rows.
   */
  data: Array<ListPatItem>;
  pagination?: Pagination;
  /**
   * Endpoint-specific extras that are NOT pagination — e.g. `pendingCents`, `basis`. Omitted when empty.
   */
  meta?: { [key: string]: object; };
}

export function ListPatResponseFromJSON(json: any): ListPatResponse {
  return ListPatResponseFromJSONTyped(json, false);
}

export function ListPatResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListPatResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'data': ((json['data'] as Array<any>).map(ListPatItemFromJSON)),
    'pagination': !exists(json, 'pagination') ? undefined : PaginationFromJSON(json['pagination']),
    'meta': !exists(json, 'meta') ? undefined : json['meta'],
  };
}

export function ListPatResponseToJSON(value?: ListPatResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'data': ((value.data as Array<any>).map(ListPatItemToJSON)),
    'pagination': PaginationToJSON(value.pagination),
    'meta': value.meta,
  };
}

