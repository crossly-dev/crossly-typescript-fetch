import { exists, mapValues } from '../../runtime.ts';
import {
  ListDropMineItem,
  ListDropMineItemFromJSON,
  ListDropMineItemFromJSONTyped,
  ListDropMineItemToJSON,
} from './ListDropMineItem.ts';
import {
  Pagination,
  PaginationFromJSON,
  PaginationFromJSONTyped,
  PaginationToJSON,
} from '../common/Pagination.ts';

/**
 * The canonical collection envelope. The array is ALWAYS under `data`, never under the noun — so one accessor works for every list endpoint.
 */
export interface ListDropMineResponse {
  /**
   * The rows.
   */
  data: Array<ListDropMineItem>;
  pagination?: Pagination;
  /**
   * Endpoint-specific extras that are NOT pagination — e.g. `pendingCents`, `basis`. Omitted when empty.
   */
  meta?: { [key: string]: object; };
}

export function ListDropMineResponseFromJSON(json: any): ListDropMineResponse {
  return ListDropMineResponseFromJSONTyped(json, false);
}

export function ListDropMineResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListDropMineResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'data': ((json['data'] as Array<any>).map(ListDropMineItemFromJSON)),
    'pagination': !exists(json, 'pagination') ? undefined : PaginationFromJSON(json['pagination']),
    'meta': !exists(json, 'meta') ? undefined : json['meta'],
  };
}

export function ListDropMineResponseToJSON(value?: ListDropMineResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'data': ((value.data as Array<any>).map(ListDropMineItemToJSON)),
    'pagination': PaginationToJSON(value.pagination),
    'meta': value.meta,
  };
}

