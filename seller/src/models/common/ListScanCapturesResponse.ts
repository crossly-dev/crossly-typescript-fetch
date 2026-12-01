import { exists, mapValues } from '../../runtime.ts';
import {
  ListScanCapturesItem,
  ListScanCapturesItemFromJSON,
  ListScanCapturesItemFromJSONTyped,
  ListScanCapturesItemToJSON,
} from './ListScanCapturesItem.ts';
import {
  Pagination,
  PaginationFromJSON,
  PaginationFromJSONTyped,
  PaginationToJSON,
} from './Pagination.ts';

/**
 * The canonical collection envelope. The array is ALWAYS under `data`, never under the noun — so one accessor works for every list endpoint.
 */
export interface ListScanCapturesResponse {
  /**
   * The rows.
   */
  data: Array<ListScanCapturesItem>;
  pagination?: Pagination;
  /**
   * Endpoint-specific extras that are NOT pagination — e.g. `pendingCents`, `basis`. Omitted when empty.
   */
  meta?: { [key: string]: object; };
}

export function ListScanCapturesResponseFromJSON(json: any): ListScanCapturesResponse {
  return ListScanCapturesResponseFromJSONTyped(json, false);
}

export function ListScanCapturesResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListScanCapturesResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'data': ((json['data'] as Array<any>).map(ListScanCapturesItemFromJSON)),
    'pagination': !exists(json, 'pagination') ? undefined : PaginationFromJSON(json['pagination']),
    'meta': !exists(json, 'meta') ? undefined : json['meta'],
  };
}

export function ListScanCapturesResponseToJSON(value?: ListScanCapturesResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'data': ((value.data as Array<any>).map(ListScanCapturesItemToJSON)),
    'pagination': PaginationToJSON(value.pagination),
    'meta': value.meta,
  };
}

