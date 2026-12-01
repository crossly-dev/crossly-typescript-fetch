import { exists, mapValues } from '../../runtime.ts';
import {
  ListWorldDecorMineItem,
  ListWorldDecorMineItemFromJSON,
  ListWorldDecorMineItemFromJSONTyped,
  ListWorldDecorMineItemToJSON,
} from './ListWorldDecorMineItem.ts';
import {
  Pagination,
  PaginationFromJSON,
  PaginationFromJSONTyped,
  PaginationToJSON,
} from '../common/Pagination.ts';

/**
 * The canonical collection envelope. The array is ALWAYS under `data`, never under the noun — so one accessor works for every list endpoint.
 */
export interface ListWorldDecorMineResponse {
  /**
   * The rows.
   */
  data: Array<ListWorldDecorMineItem>;
  pagination?: Pagination;
  /**
   * Endpoint-specific extras that are NOT pagination — e.g. `pendingCents`, `basis`. Omitted when empty.
   */
  meta?: { [key: string]: object; };
}

export function ListWorldDecorMineResponseFromJSON(json: any): ListWorldDecorMineResponse {
  return ListWorldDecorMineResponseFromJSONTyped(json, false);
}

export function ListWorldDecorMineResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListWorldDecorMineResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'data': ((json['data'] as Array<any>).map(ListWorldDecorMineItemFromJSON)),
    'pagination': !exists(json, 'pagination') ? undefined : PaginationFromJSON(json['pagination']),
    'meta': !exists(json, 'meta') ? undefined : json['meta'],
  };
}

export function ListWorldDecorMineResponseToJSON(value?: ListWorldDecorMineResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'data': ((value.data as Array<any>).map(ListWorldDecorMineItemToJSON)),
    'pagination': PaginationToJSON(value.pagination),
    'meta': value.meta,
  };
}

