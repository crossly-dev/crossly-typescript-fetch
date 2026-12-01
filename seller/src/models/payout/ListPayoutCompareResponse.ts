import { exists, mapValues } from '../../runtime.ts';
import {
  ListPayoutCompareItem,
  ListPayoutCompareItemFromJSON,
  ListPayoutCompareItemFromJSONTyped,
  ListPayoutCompareItemToJSON,
} from './ListPayoutCompareItem.ts';
import {
  Pagination,
  PaginationFromJSON,
  PaginationFromJSONTyped,
  PaginationToJSON,
} from '../common/Pagination.ts';

/**
 * The canonical collection envelope. The array is ALWAYS under `data`, never under the noun — so one accessor works for every list endpoint.
 */
export interface ListPayoutCompareResponse {
  /**
   * The rows.
   */
  data: Array<ListPayoutCompareItem>;
  pagination?: Pagination;
  /**
   * Endpoint-specific extras that are NOT pagination — e.g. `pendingCents`, `basis`. Omitted when empty.
   */
  meta?: { [key: string]: object; };
}

export function ListPayoutCompareResponseFromJSON(json: any): ListPayoutCompareResponse {
  return ListPayoutCompareResponseFromJSONTyped(json, false);
}

export function ListPayoutCompareResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListPayoutCompareResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'data': ((json['data'] as Array<any>).map(ListPayoutCompareItemFromJSON)),
    'pagination': !exists(json, 'pagination') ? undefined : PaginationFromJSON(json['pagination']),
    'meta': !exists(json, 'meta') ? undefined : json['meta'],
  };
}

export function ListPayoutCompareResponseToJSON(value?: ListPayoutCompareResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'data': ((value.data as Array<any>).map(ListPayoutCompareItemToJSON)),
    'pagination': PaginationToJSON(value.pagination),
    'meta': value.meta,
  };
}

