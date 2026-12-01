import { exists, mapValues } from '../../runtime.ts';
import {
  ListRentalHistoryItem,
  ListRentalHistoryItemFromJSON,
  ListRentalHistoryItemFromJSONTyped,
  ListRentalHistoryItemToJSON,
} from './ListRentalHistoryItem.ts';
import {
  Pagination,
  PaginationFromJSON,
  PaginationFromJSONTyped,
  PaginationToJSON,
} from '../common/Pagination.ts';

/**
 * The canonical collection envelope. The array is ALWAYS under `data`, never under the noun — so one accessor works for every list endpoint.
 */
export interface ListRentalHistoryResponse {
  /**
   * The rows.
   */
  data: Array<ListRentalHistoryItem>;
  pagination?: Pagination;
  /**
   * Endpoint-specific extras that are NOT pagination — e.g. `pendingCents`, `basis`. Omitted when empty.
   */
  meta?: { [key: string]: object; };
}

export function ListRentalHistoryResponseFromJSON(json: any): ListRentalHistoryResponse {
  return ListRentalHistoryResponseFromJSONTyped(json, false);
}

export function ListRentalHistoryResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListRentalHistoryResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'data': ((json['data'] as Array<any>).map(ListRentalHistoryItemFromJSON)),
    'pagination': !exists(json, 'pagination') ? undefined : PaginationFromJSON(json['pagination']),
    'meta': !exists(json, 'meta') ? undefined : json['meta'],
  };
}

export function ListRentalHistoryResponseToJSON(value?: ListRentalHistoryResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'data': ((value.data as Array<any>).map(ListRentalHistoryItemToJSON)),
    'pagination': PaginationToJSON(value.pagination),
    'meta': value.meta,
  };
}

