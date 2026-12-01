import { exists, mapValues } from '../../runtime.ts';
import {
  ListBillingPlansItem,
  ListBillingPlansItemFromJSON,
  ListBillingPlansItemFromJSONTyped,
  ListBillingPlansItemToJSON,
} from './ListBillingPlansItem.ts';
import {
  Pagination,
  PaginationFromJSON,
  PaginationFromJSONTyped,
  PaginationToJSON,
} from '../common/Pagination.ts';

/**
 * The canonical collection envelope. The array is ALWAYS under `data`, never under the noun — so one accessor works for every list endpoint.
 */
export interface ListBillingPlansResponse {
  /**
   * The rows.
   */
  data: Array<ListBillingPlansItem>;
  pagination?: Pagination;
  /**
   * Endpoint-specific extras that are NOT pagination — e.g. `pendingCents`, `basis`. Omitted when empty.
   */
  meta?: { [key: string]: object; };
}

export function ListBillingPlansResponseFromJSON(json: any): ListBillingPlansResponse {
  return ListBillingPlansResponseFromJSONTyped(json, false);
}

export function ListBillingPlansResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListBillingPlansResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'data': ((json['data'] as Array<any>).map(ListBillingPlansItemFromJSON)),
    'pagination': !exists(json, 'pagination') ? undefined : PaginationFromJSON(json['pagination']),
    'meta': !exists(json, 'meta') ? undefined : json['meta'],
  };
}

export function ListBillingPlansResponseToJSON(value?: ListBillingPlansResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'data': ((value.data as Array<any>).map(ListBillingPlansItemToJSON)),
    'pagination': PaginationToJSON(value.pagination),
    'meta': value.meta,
  };
}

