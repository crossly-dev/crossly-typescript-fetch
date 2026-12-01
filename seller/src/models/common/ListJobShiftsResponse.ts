import { exists, mapValues } from '../../runtime.ts';
import {
  ListJobShiftsItem,
  ListJobShiftsItemFromJSON,
  ListJobShiftsItemFromJSONTyped,
  ListJobShiftsItemToJSON,
} from './ListJobShiftsItem.ts';
import {
  Pagination,
  PaginationFromJSON,
  PaginationFromJSONTyped,
  PaginationToJSON,
} from './Pagination.ts';

/**
 * The canonical collection envelope. The array is ALWAYS under `data`, never under the noun — so one accessor works for every list endpoint.
 */
export interface ListJobShiftsResponse {
  /**
   * The rows.
   */
  data: Array<ListJobShiftsItem>;
  pagination?: Pagination;
  /**
   * Endpoint-specific extras that are NOT pagination — e.g. `pendingCents`, `basis`. Omitted when empty.
   */
  meta?: { [key: string]: object; };
}

export function ListJobShiftsResponseFromJSON(json: any): ListJobShiftsResponse {
  return ListJobShiftsResponseFromJSONTyped(json, false);
}

export function ListJobShiftsResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListJobShiftsResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'data': ((json['data'] as Array<any>).map(ListJobShiftsItemFromJSON)),
    'pagination': !exists(json, 'pagination') ? undefined : PaginationFromJSON(json['pagination']),
    'meta': !exists(json, 'meta') ? undefined : json['meta'],
  };
}

export function ListJobShiftsResponseToJSON(value?: ListJobShiftsResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'data': ((value.data as Array<any>).map(ListJobShiftsItemToJSON)),
    'pagination': PaginationToJSON(value.pagination),
    'meta': value.meta,
  };
}

