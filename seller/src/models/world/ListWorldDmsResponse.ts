import { exists, mapValues } from '../../runtime.ts';
import {
  ListWorldDmsItem,
  ListWorldDmsItemFromJSON,
  ListWorldDmsItemFromJSONTyped,
  ListWorldDmsItemToJSON,
} from './ListWorldDmsItem.ts';
import {
  Pagination,
  PaginationFromJSON,
  PaginationFromJSONTyped,
  PaginationToJSON,
} from '../common/Pagination.ts';

/**
 * The canonical collection envelope. The array is ALWAYS under `data`, never under the noun — so one accessor works for every list endpoint.
 */
export interface ListWorldDmsResponse {
  /**
   * The rows.
   */
  data: Array<ListWorldDmsItem>;
  pagination?: Pagination;
  /**
   * Endpoint-specific extras that are NOT pagination — e.g. `pendingCents`, `basis`. Omitted when empty.
   */
  meta?: { [key: string]: object; };
}

export function ListWorldDmsResponseFromJSON(json: any): ListWorldDmsResponse {
  return ListWorldDmsResponseFromJSONTyped(json, false);
}

export function ListWorldDmsResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListWorldDmsResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'data': ((json['data'] as Array<any>).map(ListWorldDmsItemFromJSON)),
    'pagination': !exists(json, 'pagination') ? undefined : PaginationFromJSON(json['pagination']),
    'meta': !exists(json, 'meta') ? undefined : json['meta'],
  };
}

export function ListWorldDmsResponseToJSON(value?: ListWorldDmsResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'data': ((value.data as Array<any>).map(ListWorldDmsItemToJSON)),
    'pagination': PaginationToJSON(value.pagination),
    'meta': value.meta,
  };
}

