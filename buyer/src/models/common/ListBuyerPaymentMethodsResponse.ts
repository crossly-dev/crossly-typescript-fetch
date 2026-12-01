import { exists, mapValues } from '../../runtime.ts';
import {
  ListBuyerPaymentMethodsItem,
  ListBuyerPaymentMethodsItemFromJSON,
  ListBuyerPaymentMethodsItemFromJSONTyped,
  ListBuyerPaymentMethodsItemToJSON,
} from './ListBuyerPaymentMethodsItem.ts';
import {
  Pagination,
  PaginationFromJSON,
  PaginationFromJSONTyped,
  PaginationToJSON,
} from './Pagination.ts';

/**
 * The canonical collection envelope. The array is ALWAYS under `data`, never under the noun — so one accessor works for every list endpoint.
 */
export interface ListBuyerPaymentMethodsResponse {
  /**
   * The rows.
   */
  data: Array<ListBuyerPaymentMethodsItem>;
  pagination?: Pagination;
  /**
   * Endpoint-specific extras that are NOT pagination — e.g. `pendingCents`, `basis`. Omitted when empty.
   */
  meta?: { [key: string]: object; };
}

export function ListBuyerPaymentMethodsResponseFromJSON(json: any): ListBuyerPaymentMethodsResponse {
  return ListBuyerPaymentMethodsResponseFromJSONTyped(json, false);
}

export function ListBuyerPaymentMethodsResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListBuyerPaymentMethodsResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'data': ((json['data'] as Array<any>).map(ListBuyerPaymentMethodsItemFromJSON)),
    'pagination': !exists(json, 'pagination') ? undefined : PaginationFromJSON(json['pagination']),
    'meta': !exists(json, 'meta') ? undefined : json['meta'],
  };
}

export function ListBuyerPaymentMethodsResponseToJSON(value?: ListBuyerPaymentMethodsResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'data': ((value.data as Array<any>).map(ListBuyerPaymentMethodsItemToJSON)),
    'pagination': PaginationToJSON(value.pagination),
    'meta': value.meta,
  };
}

