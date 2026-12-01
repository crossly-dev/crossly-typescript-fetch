import { exists, mapValues } from '../../runtime.ts';
import {
  ListInventoryHoldsItem,
  ListInventoryHoldsItemFromJSON,
  ListInventoryHoldsItemFromJSONTyped,
  ListInventoryHoldsItemToJSON,
} from './ListInventoryHoldsItem.ts';
import {
  Pagination,
  PaginationFromJSON,
  PaginationFromJSONTyped,
  PaginationToJSON,
} from '../common/Pagination.ts';

/**
 * The canonical collection envelope. The array is ALWAYS under `data`, never under the noun — so one accessor works for every list endpoint.
 */
export interface ListInventoryHoldsResponse {
  /**
   * The rows.
   */
  data: Array<ListInventoryHoldsItem>;
  pagination?: Pagination;
  /**
   * Endpoint-specific extras that are NOT pagination — e.g. `pendingCents`, `basis`. Omitted when empty.
   */
  meta?: { [key: string]: object; };
}

export function ListInventoryHoldsResponseFromJSON(json: any): ListInventoryHoldsResponse {
  return ListInventoryHoldsResponseFromJSONTyped(json, false);
}

export function ListInventoryHoldsResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListInventoryHoldsResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'data': ((json['data'] as Array<any>).map(ListInventoryHoldsItemFromJSON)),
    'pagination': !exists(json, 'pagination') ? undefined : PaginationFromJSON(json['pagination']),
    'meta': !exists(json, 'meta') ? undefined : json['meta'],
  };
}

export function ListInventoryHoldsResponseToJSON(value?: ListInventoryHoldsResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'data': ((value.data as Array<any>).map(ListInventoryHoldsItemToJSON)),
    'pagination': PaginationToJSON(value.pagination),
    'meta': value.meta,
  };
}

