import { exists, mapValues } from '../../runtime.ts';
import {
  ListWorldAvatarStockItem,
  ListWorldAvatarStockItemFromJSON,
  ListWorldAvatarStockItemFromJSONTyped,
  ListWorldAvatarStockItemToJSON,
} from './ListWorldAvatarStockItem.ts';
import {
  Pagination,
  PaginationFromJSON,
  PaginationFromJSONTyped,
  PaginationToJSON,
} from '../common/Pagination.ts';

/**
 * The canonical collection envelope. The array is ALWAYS under `data`, never under the noun — so one accessor works for every list endpoint.
 */
export interface ListWorldAvatarStockResponse {
  /**
   * The rows.
   */
  data: Array<ListWorldAvatarStockItem>;
  pagination?: Pagination;
  /**
   * Endpoint-specific extras that are NOT pagination — e.g. `pendingCents`, `basis`. Omitted when empty.
   */
  meta?: { [key: string]: object; };
}

export function ListWorldAvatarStockResponseFromJSON(json: any): ListWorldAvatarStockResponse {
  return ListWorldAvatarStockResponseFromJSONTyped(json, false);
}

export function ListWorldAvatarStockResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListWorldAvatarStockResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'data': ((json['data'] as Array<any>).map(ListWorldAvatarStockItemFromJSON)),
    'pagination': !exists(json, 'pagination') ? undefined : PaginationFromJSON(json['pagination']),
    'meta': !exists(json, 'meta') ? undefined : json['meta'],
  };
}

export function ListWorldAvatarStockResponseToJSON(value?: ListWorldAvatarStockResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'data': ((value.data as Array<any>).map(ListWorldAvatarStockItemToJSON)),
    'pagination': PaginationToJSON(value.pagination),
    'meta': value.meta,
  };
}

