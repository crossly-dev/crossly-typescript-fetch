import { exists, mapValues } from '../../runtime.ts';
import {
  ListInventoryItem,
  ListInventoryItemFromJSON,
  ListInventoryItemFromJSONTyped,
  ListInventoryItemToJSON,
} from './ListInventoryItem.ts';
import {
  Pagination,
  PaginationFromJSON,
  PaginationFromJSONTyped,
  PaginationToJSON,
} from '../common/Pagination.ts';

/**
 * The canonical collection envelope. The array is ALWAYS under `data`, never under the noun — so one accessor works for every list endpoint.
 */
export interface ListInventoryResponse {
  /**
   * The rows.
   */
  data: Array<ListInventoryItem>;
  pagination?: Pagination;
  /**
   * Endpoint-specific extras that are NOT pagination — e.g. `pendingCents`, `basis`. Omitted when empty.
   */
  meta?: { [key: string]: object; };
}

export function ListInventoryResponseFromJSON(json: any): ListInventoryResponse {
  return ListInventoryResponseFromJSONTyped(json, false);
}

export function ListInventoryResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListInventoryResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'data': ((json['data'] as Array<any>).map(ListInventoryItemFromJSON)),
    'pagination': !exists(json, 'pagination') ? undefined : PaginationFromJSON(json['pagination']),
    'meta': !exists(json, 'meta') ? undefined : json['meta'],
  };
}

export function ListInventoryResponseToJSON(value?: ListInventoryResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'data': ((value.data as Array<any>).map(ListInventoryItemToJSON)),
    'pagination': PaginationToJSON(value.pagination),
    'meta': value.meta,
  };
}

