import { exists, mapValues } from '../../runtime.ts';
import {
  ListInventoryUnitsItem,
  ListInventoryUnitsItemFromJSON,
  ListInventoryUnitsItemFromJSONTyped,
  ListInventoryUnitsItemToJSON,
} from './ListInventoryUnitsItem.ts';
import {
  Pagination,
  PaginationFromJSON,
  PaginationFromJSONTyped,
  PaginationToJSON,
} from '../common/Pagination.ts';

/**
 * The canonical collection envelope. The array is ALWAYS under `data`, never under the noun — so one accessor works for every list endpoint.
 */
export interface ListInventoryUnitsResponse {
  /**
   * The rows.
   */
  data: Array<ListInventoryUnitsItem>;
  pagination?: Pagination;
  /**
   * Endpoint-specific extras that are NOT pagination — e.g. `pendingCents`, `basis`. Omitted when empty.
   */
  meta?: { [key: string]: object; };
}

export function ListInventoryUnitsResponseFromJSON(json: any): ListInventoryUnitsResponse {
  return ListInventoryUnitsResponseFromJSONTyped(json, false);
}

export function ListInventoryUnitsResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListInventoryUnitsResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'data': ((json['data'] as Array<any>).map(ListInventoryUnitsItemFromJSON)),
    'pagination': !exists(json, 'pagination') ? undefined : PaginationFromJSON(json['pagination']),
    'meta': !exists(json, 'meta') ? undefined : json['meta'],
  };
}

export function ListInventoryUnitsResponseToJSON(value?: ListInventoryUnitsResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'data': ((value.data as Array<any>).map(ListInventoryUnitsItemToJSON)),
    'pagination': PaginationToJSON(value.pagination),
    'meta': value.meta,
  };
}

