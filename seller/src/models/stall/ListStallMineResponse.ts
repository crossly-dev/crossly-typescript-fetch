import { exists, mapValues } from '../../runtime.ts';
import {
  ListStallMineItem,
  ListStallMineItemFromJSON,
  ListStallMineItemFromJSONTyped,
  ListStallMineItemToJSON,
} from './ListStallMineItem.ts';
import {
  Pagination,
  PaginationFromJSON,
  PaginationFromJSONTyped,
  PaginationToJSON,
} from '../common/Pagination.ts';

/**
 * The canonical collection envelope. The array is ALWAYS under `data`, never under the noun — so one accessor works for every list endpoint.
 */
export interface ListStallMineResponse {
  /**
   * The rows.
   */
  data: Array<ListStallMineItem>;
  pagination?: Pagination;
  /**
   * Endpoint-specific extras that are NOT pagination — e.g. `pendingCents`, `basis`. Omitted when empty.
   */
  meta?: { [key: string]: object; };
}

export function ListStallMineResponseFromJSON(json: any): ListStallMineResponse {
  return ListStallMineResponseFromJSONTyped(json, false);
}

export function ListStallMineResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListStallMineResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'data': ((json['data'] as Array<any>).map(ListStallMineItemFromJSON)),
    'pagination': !exists(json, 'pagination') ? undefined : PaginationFromJSON(json['pagination']),
    'meta': !exists(json, 'meta') ? undefined : json['meta'],
  };
}

export function ListStallMineResponseToJSON(value?: ListStallMineResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'data': ((value.data as Array<any>).map(ListStallMineItemToJSON)),
    'pagination': PaginationToJSON(value.pagination),
    'meta': value.meta,
  };
}

