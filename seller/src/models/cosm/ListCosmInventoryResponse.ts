import { exists, mapValues } from '../../runtime.ts';
import {
  ListCosmInventoryItem,
  ListCosmInventoryItemFromJSON,
  ListCosmInventoryItemFromJSONTyped,
  ListCosmInventoryItemToJSON,
} from './ListCosmInventoryItem.ts';
import {
  Pagination,
  PaginationFromJSON,
  PaginationFromJSONTyped,
  PaginationToJSON,
} from '../common/Pagination.ts';

/**
 * The canonical collection envelope. The array is ALWAYS under `data`, never under the noun — so one accessor works for every list endpoint.
 */
export interface ListCosmInventoryResponse {
  /**
   * The rows.
   */
  data: Array<ListCosmInventoryItem>;
  pagination?: Pagination;
  /**
   * Endpoint-specific extras that are NOT pagination — e.g. `pendingCents`, `basis`. Omitted when empty.
   */
  meta?: { [key: string]: object; };
}

export function ListCosmInventoryResponseFromJSON(json: any): ListCosmInventoryResponse {
  return ListCosmInventoryResponseFromJSONTyped(json, false);
}

export function ListCosmInventoryResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListCosmInventoryResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'data': ((json['data'] as Array<any>).map(ListCosmInventoryItemFromJSON)),
    'pagination': !exists(json, 'pagination') ? undefined : PaginationFromJSON(json['pagination']),
    'meta': !exists(json, 'meta') ? undefined : json['meta'],
  };
}

export function ListCosmInventoryResponseToJSON(value?: ListCosmInventoryResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'data': ((value.data as Array<any>).map(ListCosmInventoryItemToJSON)),
    'pagination': PaginationToJSON(value.pagination),
    'meta': value.meta,
  };
}

