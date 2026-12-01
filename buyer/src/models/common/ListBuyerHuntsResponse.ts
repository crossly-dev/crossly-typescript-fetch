import { exists, mapValues } from '../../runtime.ts';
import {
  ListBuyerHuntsItem,
  ListBuyerHuntsItemFromJSON,
  ListBuyerHuntsItemFromJSONTyped,
  ListBuyerHuntsItemToJSON,
} from './ListBuyerHuntsItem.ts';
import {
  Pagination,
  PaginationFromJSON,
  PaginationFromJSONTyped,
  PaginationToJSON,
} from './Pagination.ts';

/**
 * The canonical collection envelope. The array is ALWAYS under `data`, never under the noun — so one accessor works for every list endpoint.
 */
export interface ListBuyerHuntsResponse {
  /**
   * The rows.
   */
  data: Array<ListBuyerHuntsItem>;
  pagination?: Pagination;
  /**
   * Endpoint-specific extras that are NOT pagination — e.g. `pendingCents`, `basis`. Omitted when empty.
   */
  meta?: { [key: string]: object; };
}

export function ListBuyerHuntsResponseFromJSON(json: any): ListBuyerHuntsResponse {
  return ListBuyerHuntsResponseFromJSONTyped(json, false);
}

export function ListBuyerHuntsResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListBuyerHuntsResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'data': ((json['data'] as Array<any>).map(ListBuyerHuntsItemFromJSON)),
    'pagination': !exists(json, 'pagination') ? undefined : PaginationFromJSON(json['pagination']),
    'meta': !exists(json, 'meta') ? undefined : json['meta'],
  };
}

export function ListBuyerHuntsResponseToJSON(value?: ListBuyerHuntsResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'data': ((value.data as Array<any>).map(ListBuyerHuntsItemToJSON)),
    'pagination': PaginationToJSON(value.pagination),
    'meta': value.meta,
  };
}

