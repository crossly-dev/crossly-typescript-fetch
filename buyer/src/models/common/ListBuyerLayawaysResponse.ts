import { exists, mapValues } from '../../runtime.ts';
import {
  ListBuyerLayawaysItem,
  ListBuyerLayawaysItemFromJSON,
  ListBuyerLayawaysItemFromJSONTyped,
  ListBuyerLayawaysItemToJSON,
} from './ListBuyerLayawaysItem.ts';
import {
  Pagination,
  PaginationFromJSON,
  PaginationFromJSONTyped,
  PaginationToJSON,
} from './Pagination.ts';

/**
 * The canonical collection envelope. The array is ALWAYS under `data`, never under the noun — so one accessor works for every list endpoint.
 */
export interface ListBuyerLayawaysResponse {
  /**
   * The rows.
   */
  data: Array<ListBuyerLayawaysItem>;
  pagination?: Pagination;
  /**
   * Endpoint-specific extras that are NOT pagination — e.g. `pendingCents`, `basis`. Omitted when empty.
   */
  meta?: { [key: string]: object; };
}

export function ListBuyerLayawaysResponseFromJSON(json: any): ListBuyerLayawaysResponse {
  return ListBuyerLayawaysResponseFromJSONTyped(json, false);
}

export function ListBuyerLayawaysResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListBuyerLayawaysResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'data': ((json['data'] as Array<any>).map(ListBuyerLayawaysItemFromJSON)),
    'pagination': !exists(json, 'pagination') ? undefined : PaginationFromJSON(json['pagination']),
    'meta': !exists(json, 'meta') ? undefined : json['meta'],
  };
}

export function ListBuyerLayawaysResponseToJSON(value?: ListBuyerLayawaysResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'data': ((value.data as Array<any>).map(ListBuyerLayawaysItemToJSON)),
    'pagination': PaginationToJSON(value.pagination),
    'meta': value.meta,
  };
}

