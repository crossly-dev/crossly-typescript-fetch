import { exists, mapValues } from '../../runtime.ts';
import {
  ListWorldPlaceBansItem,
  ListWorldPlaceBansItemFromJSON,
  ListWorldPlaceBansItemFromJSONTyped,
  ListWorldPlaceBansItemToJSON,
} from './ListWorldPlaceBansItem.ts';
import {
  Pagination,
  PaginationFromJSON,
  PaginationFromJSONTyped,
  PaginationToJSON,
} from '../common/Pagination.ts';

/**
 * The canonical collection envelope. The array is ALWAYS under `data`, never under the noun — so one accessor works for every list endpoint.
 */
export interface ListWorldPlaceBansResponse {
  /**
   * The rows.
   */
  data: Array<ListWorldPlaceBansItem>;
  pagination?: Pagination;
  /**
   * Endpoint-specific extras that are NOT pagination — e.g. `pendingCents`, `basis`. Omitted when empty.
   */
  meta?: { [key: string]: object; };
}

export function ListWorldPlaceBansResponseFromJSON(json: any): ListWorldPlaceBansResponse {
  return ListWorldPlaceBansResponseFromJSONTyped(json, false);
}

export function ListWorldPlaceBansResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListWorldPlaceBansResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'data': ((json['data'] as Array<any>).map(ListWorldPlaceBansItemFromJSON)),
    'pagination': !exists(json, 'pagination') ? undefined : PaginationFromJSON(json['pagination']),
    'meta': !exists(json, 'meta') ? undefined : json['meta'],
  };
}

export function ListWorldPlaceBansResponseToJSON(value?: ListWorldPlaceBansResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'data': ((value.data as Array<any>).map(ListWorldPlaceBansItemToJSON)),
    'pagination': PaginationToJSON(value.pagination),
    'meta': value.meta,
  };
}

