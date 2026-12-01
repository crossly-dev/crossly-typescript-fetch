import { exists, mapValues } from '../../runtime.ts';
import {
  ListNeighbourhoodsItem,
  ListNeighbourhoodsItemFromJSON,
  ListNeighbourhoodsItemFromJSONTyped,
  ListNeighbourhoodsItemToJSON,
} from './ListNeighbourhoodsItem.ts';
import {
  Pagination,
  PaginationFromJSON,
  PaginationFromJSONTyped,
  PaginationToJSON,
} from './Pagination.ts';

/**
 * The canonical collection envelope. The array is ALWAYS under `data`, never under the noun — so one accessor works for every list endpoint.
 */
export interface ListNeighbourhoodsResponse {
  /**
   * The rows.
   */
  data: Array<ListNeighbourhoodsItem>;
  pagination?: Pagination;
  /**
   * Endpoint-specific extras that are NOT pagination — e.g. `pendingCents`, `basis`. Omitted when empty.
   */
  meta?: { [key: string]: object; };
}

export function ListNeighbourhoodsResponseFromJSON(json: any): ListNeighbourhoodsResponse {
  return ListNeighbourhoodsResponseFromJSONTyped(json, false);
}

export function ListNeighbourhoodsResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListNeighbourhoodsResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'data': ((json['data'] as Array<any>).map(ListNeighbourhoodsItemFromJSON)),
    'pagination': !exists(json, 'pagination') ? undefined : PaginationFromJSON(json['pagination']),
    'meta': !exists(json, 'meta') ? undefined : json['meta'],
  };
}

export function ListNeighbourhoodsResponseToJSON(value?: ListNeighbourhoodsResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'data': ((value.data as Array<any>).map(ListNeighbourhoodsItemToJSON)),
    'pagination': PaginationToJSON(value.pagination),
    'meta': value.meta,
  };
}

