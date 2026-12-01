import { exists, mapValues } from '../../runtime.ts';
import {
  ListBuyerTryOnsItem,
  ListBuyerTryOnsItemFromJSON,
  ListBuyerTryOnsItemFromJSONTyped,
  ListBuyerTryOnsItemToJSON,
} from './ListBuyerTryOnsItem.ts';
import {
  Pagination,
  PaginationFromJSON,
  PaginationFromJSONTyped,
  PaginationToJSON,
} from './Pagination.ts';

/**
 * The canonical collection envelope. The array is ALWAYS under `data`, never under the noun — so one accessor works for every list endpoint.
 */
export interface ListBuyerTryOnsResponse {
  /**
   * The rows.
   */
  data: Array<ListBuyerTryOnsItem>;
  pagination?: Pagination;
  /**
   * Endpoint-specific extras that are NOT pagination — e.g. `pendingCents`, `basis`. Omitted when empty.
   */
  meta?: { [key: string]: object; };
}

export function ListBuyerTryOnsResponseFromJSON(json: any): ListBuyerTryOnsResponse {
  return ListBuyerTryOnsResponseFromJSONTyped(json, false);
}

export function ListBuyerTryOnsResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListBuyerTryOnsResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'data': ((json['data'] as Array<any>).map(ListBuyerTryOnsItemFromJSON)),
    'pagination': !exists(json, 'pagination') ? undefined : PaginationFromJSON(json['pagination']),
    'meta': !exists(json, 'meta') ? undefined : json['meta'],
  };
}

export function ListBuyerTryOnsResponseToJSON(value?: ListBuyerTryOnsResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'data': ((value.data as Array<any>).map(ListBuyerTryOnsItemToJSON)),
    'pagination': PaginationToJSON(value.pagination),
    'meta': value.meta,
  };
}

