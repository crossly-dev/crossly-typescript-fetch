import { exists, mapValues } from '../../runtime.ts';
import {
  ListInventoryActivityItem,
  ListInventoryActivityItemFromJSON,
  ListInventoryActivityItemFromJSONTyped,
  ListInventoryActivityItemToJSON,
} from './ListInventoryActivityItem.ts';
import {
  Pagination,
  PaginationFromJSON,
  PaginationFromJSONTyped,
  PaginationToJSON,
} from '../common/Pagination.ts';

/**
 * The canonical collection envelope. The array is ALWAYS under `data`, never under the noun — so one accessor works for every list endpoint.
 */
export interface ListInventoryActivityResponse {
  /**
   * The rows.
   */
  data: Array<ListInventoryActivityItem>;
  pagination?: Pagination;
  /**
   * Endpoint-specific extras that are NOT pagination — e.g. `pendingCents`, `basis`. Omitted when empty.
   */
  meta?: { [key: string]: object; };
}

export function ListInventoryActivityResponseFromJSON(json: any): ListInventoryActivityResponse {
  return ListInventoryActivityResponseFromJSONTyped(json, false);
}

export function ListInventoryActivityResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListInventoryActivityResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'data': ((json['data'] as Array<any>).map(ListInventoryActivityItemFromJSON)),
    'pagination': !exists(json, 'pagination') ? undefined : PaginationFromJSON(json['pagination']),
    'meta': !exists(json, 'meta') ? undefined : json['meta'],
  };
}

export function ListInventoryActivityResponseToJSON(value?: ListInventoryActivityResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'data': ((value.data as Array<any>).map(ListInventoryActivityItemToJSON)),
    'pagination': PaginationToJSON(value.pagination),
    'meta': value.meta,
  };
}

