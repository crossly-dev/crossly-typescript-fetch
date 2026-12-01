import { exists, mapValues } from '../../runtime.ts';
import {
  ListBillingAppAllowancesItem,
  ListBillingAppAllowancesItemFromJSON,
  ListBillingAppAllowancesItemFromJSONTyped,
  ListBillingAppAllowancesItemToJSON,
} from './ListBillingAppAllowancesItem.ts';
import {
  Pagination,
  PaginationFromJSON,
  PaginationFromJSONTyped,
  PaginationToJSON,
} from '../common/Pagination.ts';

/**
 * The canonical collection envelope. The array is ALWAYS under `data`, never under the noun — so one accessor works for every list endpoint.
 */
export interface ListBillingAppAllowancesResponse {
  /**
   * The rows.
   */
  data: Array<ListBillingAppAllowancesItem>;
  pagination?: Pagination;
  /**
   * Endpoint-specific extras that are NOT pagination — e.g. `pendingCents`, `basis`. Omitted when empty.
   */
  meta?: { [key: string]: object; };
}

export function ListBillingAppAllowancesResponseFromJSON(json: any): ListBillingAppAllowancesResponse {
  return ListBillingAppAllowancesResponseFromJSONTyped(json, false);
}

export function ListBillingAppAllowancesResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListBillingAppAllowancesResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'data': ((json['data'] as Array<any>).map(ListBillingAppAllowancesItemFromJSON)),
    'pagination': !exists(json, 'pagination') ? undefined : PaginationFromJSON(json['pagination']),
    'meta': !exists(json, 'meta') ? undefined : json['meta'],
  };
}

export function ListBillingAppAllowancesResponseToJSON(value?: ListBillingAppAllowancesResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'data': ((value.data as Array<any>).map(ListBillingAppAllowancesItemToJSON)),
    'pagination': PaginationToJSON(value.pagination),
    'meta': value.meta,
  };
}

