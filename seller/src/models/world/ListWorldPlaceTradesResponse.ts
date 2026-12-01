import { exists, mapValues } from '../../runtime.ts';
import {
  ListWorldPlaceTradesItem,
  ListWorldPlaceTradesItemFromJSON,
  ListWorldPlaceTradesItemFromJSONTyped,
  ListWorldPlaceTradesItemToJSON,
} from './ListWorldPlaceTradesItem.ts';
import {
  Pagination,
  PaginationFromJSON,
  PaginationFromJSONTyped,
  PaginationToJSON,
} from '../common/Pagination.ts';

/**
 * The canonical collection envelope. The array is ALWAYS under `data`, never under the noun — so one accessor works for every list endpoint.
 */
export interface ListWorldPlaceTradesResponse {
  /**
   * The rows.
   */
  data: Array<ListWorldPlaceTradesItem>;
  pagination?: Pagination;
  /**
   * Endpoint-specific extras that are NOT pagination — e.g. `pendingCents`, `basis`. Omitted when empty.
   */
  meta?: { [key: string]: object; };
}

export function ListWorldPlaceTradesResponseFromJSON(json: any): ListWorldPlaceTradesResponse {
  return ListWorldPlaceTradesResponseFromJSONTyped(json, false);
}

export function ListWorldPlaceTradesResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListWorldPlaceTradesResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'data': ((json['data'] as Array<any>).map(ListWorldPlaceTradesItemFromJSON)),
    'pagination': !exists(json, 'pagination') ? undefined : PaginationFromJSON(json['pagination']),
    'meta': !exists(json, 'meta') ? undefined : json['meta'],
  };
}

export function ListWorldPlaceTradesResponseToJSON(value?: ListWorldPlaceTradesResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'data': ((value.data as Array<any>).map(ListWorldPlaceTradesItemToJSON)),
    'pagination': PaginationToJSON(value.pagination),
    'meta': value.meta,
  };
}

