import { exists, mapValues } from '../../runtime.ts';
import {
  ListBuyerProtectionPlansItem,
  ListBuyerProtectionPlansItemFromJSON,
  ListBuyerProtectionPlansItemFromJSONTyped,
  ListBuyerProtectionPlansItemToJSON,
} from './ListBuyerProtectionPlansItem.ts';
import {
  Pagination,
  PaginationFromJSON,
  PaginationFromJSONTyped,
  PaginationToJSON,
} from './Pagination.ts';

/**
 * The canonical collection envelope. The array is ALWAYS under `data`, never under the noun — so one accessor works for every list endpoint.
 */
export interface ListBuyerProtectionPlansResponse {
  /**
   * The rows.
   */
  data: Array<ListBuyerProtectionPlansItem>;
  pagination?: Pagination;
  /**
   * Endpoint-specific extras that are NOT pagination — e.g. `pendingCents`, `basis`. Omitted when empty.
   */
  meta?: { [key: string]: object; };
}

export function ListBuyerProtectionPlansResponseFromJSON(json: any): ListBuyerProtectionPlansResponse {
  return ListBuyerProtectionPlansResponseFromJSONTyped(json, false);
}

export function ListBuyerProtectionPlansResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListBuyerProtectionPlansResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'data': ((json['data'] as Array<any>).map(ListBuyerProtectionPlansItemFromJSON)),
    'pagination': !exists(json, 'pagination') ? undefined : PaginationFromJSON(json['pagination']),
    'meta': !exists(json, 'meta') ? undefined : json['meta'],
  };
}

export function ListBuyerProtectionPlansResponseToJSON(value?: ListBuyerProtectionPlansResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'data': ((value.data as Array<any>).map(ListBuyerProtectionPlansItemToJSON)),
    'pagination': PaginationToJSON(value.pagination),
    'meta': value.meta,
  };
}

