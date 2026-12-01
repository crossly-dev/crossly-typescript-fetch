import { exists, mapValues } from '../../runtime.ts';
import {
  ListInventoryAdjustmentsItem,
  ListInventoryAdjustmentsItemFromJSON,
  ListInventoryAdjustmentsItemFromJSONTyped,
  ListInventoryAdjustmentsItemToJSON,
} from './ListInventoryAdjustmentsItem.ts';
import {
  Pagination,
  PaginationFromJSON,
  PaginationFromJSONTyped,
  PaginationToJSON,
} from '../common/Pagination.ts';

/**
 * The canonical collection envelope. The array is ALWAYS under `data`, never under the noun — so one accessor works for every list endpoint.
 */
export interface ListInventoryAdjustmentsResponse {
  /**
   * The rows.
   */
  data: Array<ListInventoryAdjustmentsItem>;
  pagination?: Pagination;
  /**
   * Endpoint-specific extras that are NOT pagination — e.g. `pendingCents`, `basis`. Omitted when empty.
   */
  meta?: { [key: string]: object; };
}

export function ListInventoryAdjustmentsResponseFromJSON(json: any): ListInventoryAdjustmentsResponse {
  return ListInventoryAdjustmentsResponseFromJSONTyped(json, false);
}

export function ListInventoryAdjustmentsResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListInventoryAdjustmentsResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'data': ((json['data'] as Array<any>).map(ListInventoryAdjustmentsItemFromJSON)),
    'pagination': !exists(json, 'pagination') ? undefined : PaginationFromJSON(json['pagination']),
    'meta': !exists(json, 'meta') ? undefined : json['meta'],
  };
}

export function ListInventoryAdjustmentsResponseToJSON(value?: ListInventoryAdjustmentsResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'data': ((value.data as Array<any>).map(ListInventoryAdjustmentsItemToJSON)),
    'pagination': PaginationToJSON(value.pagination),
    'meta': value.meta,
  };
}

