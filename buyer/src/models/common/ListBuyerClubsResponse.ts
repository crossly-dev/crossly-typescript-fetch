import { exists, mapValues } from '../../runtime.ts';
import {
  ListBuyerClubsItem,
  ListBuyerClubsItemFromJSON,
  ListBuyerClubsItemFromJSONTyped,
  ListBuyerClubsItemToJSON,
} from './ListBuyerClubsItem.ts';
import {
  Pagination,
  PaginationFromJSON,
  PaginationFromJSONTyped,
  PaginationToJSON,
} from './Pagination.ts';

/**
 * The canonical collection envelope. The array is ALWAYS under `data`, never under the noun — so one accessor works for every list endpoint.
 */
export interface ListBuyerClubsResponse {
  /**
   * The rows.
   */
  data: Array<ListBuyerClubsItem>;
  pagination?: Pagination;
  /**
   * Endpoint-specific extras that are NOT pagination — e.g. `pendingCents`, `basis`. Omitted when empty.
   */
  meta?: { [key: string]: object; };
}

export function ListBuyerClubsResponseFromJSON(json: any): ListBuyerClubsResponse {
  return ListBuyerClubsResponseFromJSONTyped(json, false);
}

export function ListBuyerClubsResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListBuyerClubsResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'data': ((json['data'] as Array<any>).map(ListBuyerClubsItemFromJSON)),
    'pagination': !exists(json, 'pagination') ? undefined : PaginationFromJSON(json['pagination']),
    'meta': !exists(json, 'meta') ? undefined : json['meta'],
  };
}

export function ListBuyerClubsResponseToJSON(value?: ListBuyerClubsResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'data': ((value.data as Array<any>).map(ListBuyerClubsItemToJSON)),
    'pagination': PaginationToJSON(value.pagination),
    'meta': value.meta,
  };
}

