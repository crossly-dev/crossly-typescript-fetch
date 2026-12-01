import { exists, mapValues } from '../../runtime.ts';
import {
  ListWholesaleOrdersItem,
  ListWholesaleOrdersItemFromJSON,
  ListWholesaleOrdersItemFromJSONTyped,
  ListWholesaleOrdersItemToJSON,
} from './ListWholesaleOrdersItem.ts';
import {
  Pagination,
  PaginationFromJSON,
  PaginationFromJSONTyped,
  PaginationToJSON,
} from '../common/Pagination.ts';

/**
 * The canonical collection envelope. The array is ALWAYS under `data`, never under the noun — so one accessor works for every list endpoint.
 */
export interface ListWholesaleOrdersResponse {
  /**
   * The rows.
   */
  data: Array<ListWholesaleOrdersItem>;
  pagination?: Pagination;
  /**
   * Endpoint-specific extras that are NOT pagination — e.g. `pendingCents`, `basis`. Omitted when empty.
   */
  meta?: { [key: string]: object; };
}

export function ListWholesaleOrdersResponseFromJSON(json: any): ListWholesaleOrdersResponse {
  return ListWholesaleOrdersResponseFromJSONTyped(json, false);
}

export function ListWholesaleOrdersResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListWholesaleOrdersResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'data': ((json['data'] as Array<any>).map(ListWholesaleOrdersItemFromJSON)),
    'pagination': !exists(json, 'pagination') ? undefined : PaginationFromJSON(json['pagination']),
    'meta': !exists(json, 'meta') ? undefined : json['meta'],
  };
}

export function ListWholesaleOrdersResponseToJSON(value?: ListWholesaleOrdersResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'data': ((value.data as Array<any>).map(ListWholesaleOrdersItemToJSON)),
    'pagination': PaginationToJSON(value.pagination),
    'meta': value.meta,
  };
}

