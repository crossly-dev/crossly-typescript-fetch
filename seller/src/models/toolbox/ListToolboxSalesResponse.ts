import { exists, mapValues } from '../../runtime.ts';
import {
  ListToolboxSalesItem,
  ListToolboxSalesItemFromJSON,
  ListToolboxSalesItemFromJSONTyped,
  ListToolboxSalesItemToJSON,
} from './ListToolboxSalesItem.ts';
import {
  Pagination,
  PaginationFromJSON,
  PaginationFromJSONTyped,
  PaginationToJSON,
} from '../common/Pagination.ts';

/**
 * The canonical collection envelope. The array is ALWAYS under `data`, never under the noun — so one accessor works for every list endpoint.
 */
export interface ListToolboxSalesResponse {
  /**
   * The rows.
   */
  data: Array<ListToolboxSalesItem>;
  pagination?: Pagination;
  /**
   * Endpoint-specific extras that are NOT pagination — e.g. `pendingCents`, `basis`. Omitted when empty.
   */
  meta?: { [key: string]: object; };
}

export function ListToolboxSalesResponseFromJSON(json: any): ListToolboxSalesResponse {
  return ListToolboxSalesResponseFromJSONTyped(json, false);
}

export function ListToolboxSalesResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListToolboxSalesResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'data': ((json['data'] as Array<any>).map(ListToolboxSalesItemFromJSON)),
    'pagination': !exists(json, 'pagination') ? undefined : PaginationFromJSON(json['pagination']),
    'meta': !exists(json, 'meta') ? undefined : json['meta'],
  };
}

export function ListToolboxSalesResponseToJSON(value?: ListToolboxSalesResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'data': ((value.data as Array<any>).map(ListToolboxSalesItemToJSON)),
    'pagination': PaginationToJSON(value.pagination),
    'meta': value.meta,
  };
}

