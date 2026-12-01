import { exists, mapValues } from '../../runtime.ts';
import {
  ListDiscountCodeRedemptionsItem,
  ListDiscountCodeRedemptionsItemFromJSON,
  ListDiscountCodeRedemptionsItemFromJSONTyped,
  ListDiscountCodeRedemptionsItemToJSON,
} from './ListDiscountCodeRedemptionsItem.ts';
import {
  Pagination,
  PaginationFromJSON,
  PaginationFromJSONTyped,
  PaginationToJSON,
} from '../common/Pagination.ts';

/**
 * The canonical collection envelope. The array is ALWAYS under `data`, never under the noun — so one accessor works for every list endpoint.
 */
export interface ListDiscountCodeRedemptionsResponse {
  /**
   * The rows.
   */
  data: Array<ListDiscountCodeRedemptionsItem>;
  pagination?: Pagination;
  /**
   * Endpoint-specific extras that are NOT pagination — e.g. `pendingCents`, `basis`. Omitted when empty.
   */
  meta?: { [key: string]: object; };
}

export function ListDiscountCodeRedemptionsResponseFromJSON(json: any): ListDiscountCodeRedemptionsResponse {
  return ListDiscountCodeRedemptionsResponseFromJSONTyped(json, false);
}

export function ListDiscountCodeRedemptionsResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListDiscountCodeRedemptionsResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'data': ((json['data'] as Array<any>).map(ListDiscountCodeRedemptionsItemFromJSON)),
    'pagination': !exists(json, 'pagination') ? undefined : PaginationFromJSON(json['pagination']),
    'meta': !exists(json, 'meta') ? undefined : json['meta'],
  };
}

export function ListDiscountCodeRedemptionsResponseToJSON(value?: ListDiscountCodeRedemptionsResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'data': ((value.data as Array<any>).map(ListDiscountCodeRedemptionsItemToJSON)),
    'pagination': PaginationToJSON(value.pagination),
    'meta': value.meta,
  };
}

