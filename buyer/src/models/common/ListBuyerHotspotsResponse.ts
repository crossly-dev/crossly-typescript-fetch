import { exists, mapValues } from '../../runtime.ts';
import {
  ListBuyerHotspotsItem,
  ListBuyerHotspotsItemFromJSON,
  ListBuyerHotspotsItemFromJSONTyped,
  ListBuyerHotspotsItemToJSON,
} from './ListBuyerHotspotsItem.ts';
import {
  Pagination,
  PaginationFromJSON,
  PaginationFromJSONTyped,
  PaginationToJSON,
} from './Pagination.ts';

/**
 * The canonical collection envelope. The array is ALWAYS under `data`, never under the noun — so one accessor works for every list endpoint.
 */
export interface ListBuyerHotspotsResponse {
  /**
   * The rows.
   */
  data: Array<ListBuyerHotspotsItem>;
  pagination?: Pagination;
  /**
   * Endpoint-specific extras that are NOT pagination — e.g. `pendingCents`, `basis`. Omitted when empty.
   */
  meta?: { [key: string]: object; };
}

export function ListBuyerHotspotsResponseFromJSON(json: any): ListBuyerHotspotsResponse {
  return ListBuyerHotspotsResponseFromJSONTyped(json, false);
}

export function ListBuyerHotspotsResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListBuyerHotspotsResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'data': ((json['data'] as Array<any>).map(ListBuyerHotspotsItemFromJSON)),
    'pagination': !exists(json, 'pagination') ? undefined : PaginationFromJSON(json['pagination']),
    'meta': !exists(json, 'meta') ? undefined : json['meta'],
  };
}

export function ListBuyerHotspotsResponseToJSON(value?: ListBuyerHotspotsResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'data': ((value.data as Array<any>).map(ListBuyerHotspotsItemToJSON)),
    'pagination': PaginationToJSON(value.pagination),
    'meta': value.meta,
  };
}

