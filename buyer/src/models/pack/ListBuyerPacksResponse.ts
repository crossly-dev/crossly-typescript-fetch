import { exists, mapValues } from '../../runtime.ts';
import {
  ListBuyerPacksItem,
  ListBuyerPacksItemFromJSON,
  ListBuyerPacksItemFromJSONTyped,
  ListBuyerPacksItemToJSON,
} from './ListBuyerPacksItem.ts';
import {
  Pagination,
  PaginationFromJSON,
  PaginationFromJSONTyped,
  PaginationToJSON,
} from '../common/Pagination.ts';

/**
 * The canonical collection envelope. The array is ALWAYS under `data`, never under the noun — so one accessor works for every list endpoint.
 */
export interface ListBuyerPacksResponse {
  /**
   * The rows.
   */
  data: Array<ListBuyerPacksItem>;
  pagination?: Pagination;
  /**
   * Endpoint-specific extras that are NOT pagination — e.g. `pendingCents`, `basis`. Omitted when empty.
   */
  meta?: { [key: string]: object; };
}

export function ListBuyerPacksResponseFromJSON(json: any): ListBuyerPacksResponse {
  return ListBuyerPacksResponseFromJSONTyped(json, false);
}

export function ListBuyerPacksResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListBuyerPacksResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'data': ((json['data'] as Array<any>).map(ListBuyerPacksItemFromJSON)),
    'pagination': !exists(json, 'pagination') ? undefined : PaginationFromJSON(json['pagination']),
    'meta': !exists(json, 'meta') ? undefined : json['meta'],
  };
}

export function ListBuyerPacksResponseToJSON(value?: ListBuyerPacksResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'data': ((value.data as Array<any>).map(ListBuyerPacksItemToJSON)),
    'pagination': PaginationToJSON(value.pagination),
    'meta': value.meta,
  };
}

