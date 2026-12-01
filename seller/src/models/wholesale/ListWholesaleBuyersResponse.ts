import { exists, mapValues } from '../../runtime.ts';
import {
  ListWholesaleBuyersItem,
  ListWholesaleBuyersItemFromJSON,
  ListWholesaleBuyersItemFromJSONTyped,
  ListWholesaleBuyersItemToJSON,
} from './ListWholesaleBuyersItem.ts';
import {
  Pagination,
  PaginationFromJSON,
  PaginationFromJSONTyped,
  PaginationToJSON,
} from '../common/Pagination.ts';

/**
 * The canonical collection envelope. The array is ALWAYS under `data`, never under the noun — so one accessor works for every list endpoint.
 */
export interface ListWholesaleBuyersResponse {
  /**
   * The rows.
   */
  data: Array<ListWholesaleBuyersItem>;
  pagination?: Pagination;
  /**
   * Endpoint-specific extras that are NOT pagination — e.g. `pendingCents`, `basis`. Omitted when empty.
   */
  meta?: { [key: string]: object; };
}

export function ListWholesaleBuyersResponseFromJSON(json: any): ListWholesaleBuyersResponse {
  return ListWholesaleBuyersResponseFromJSONTyped(json, false);
}

export function ListWholesaleBuyersResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListWholesaleBuyersResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'data': ((json['data'] as Array<any>).map(ListWholesaleBuyersItemFromJSON)),
    'pagination': !exists(json, 'pagination') ? undefined : PaginationFromJSON(json['pagination']),
    'meta': !exists(json, 'meta') ? undefined : json['meta'],
  };
}

export function ListWholesaleBuyersResponseToJSON(value?: ListWholesaleBuyersResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'data': ((value.data as Array<any>).map(ListWholesaleBuyersItemToJSON)),
    'pagination': PaginationToJSON(value.pagination),
    'meta': value.meta,
  };
}

