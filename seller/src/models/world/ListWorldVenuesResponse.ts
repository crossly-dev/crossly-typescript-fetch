import { exists, mapValues } from '../../runtime.ts';
import {
  ListWorldVenuesItem,
  ListWorldVenuesItemFromJSON,
  ListWorldVenuesItemFromJSONTyped,
  ListWorldVenuesItemToJSON,
} from './ListWorldVenuesItem.ts';
import {
  Pagination,
  PaginationFromJSON,
  PaginationFromJSONTyped,
  PaginationToJSON,
} from '../common/Pagination.ts';

/**
 * The canonical collection envelope. The array is ALWAYS under `data`, never under the noun — so one accessor works for every list endpoint.
 */
export interface ListWorldVenuesResponse {
  /**
   * The rows.
   */
  data: Array<ListWorldVenuesItem>;
  pagination?: Pagination;
  /**
   * Endpoint-specific extras that are NOT pagination — e.g. `pendingCents`, `basis`. Omitted when empty.
   */
  meta?: { [key: string]: object; };
}

export function ListWorldVenuesResponseFromJSON(json: any): ListWorldVenuesResponse {
  return ListWorldVenuesResponseFromJSONTyped(json, false);
}

export function ListWorldVenuesResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListWorldVenuesResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'data': ((json['data'] as Array<any>).map(ListWorldVenuesItemFromJSON)),
    'pagination': !exists(json, 'pagination') ? undefined : PaginationFromJSON(json['pagination']),
    'meta': !exists(json, 'meta') ? undefined : json['meta'],
  };
}

export function ListWorldVenuesResponseToJSON(value?: ListWorldVenuesResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'data': ((value.data as Array<any>).map(ListWorldVenuesItemToJSON)),
    'pagination': PaginationToJSON(value.pagination),
    'meta': value.meta,
  };
}

