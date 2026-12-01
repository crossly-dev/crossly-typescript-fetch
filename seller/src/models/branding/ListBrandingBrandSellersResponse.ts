import { exists, mapValues } from '../../runtime.ts';
import {
  ListBrandingBrandSellersItem,
  ListBrandingBrandSellersItemFromJSON,
  ListBrandingBrandSellersItemFromJSONTyped,
  ListBrandingBrandSellersItemToJSON,
} from './ListBrandingBrandSellersItem.ts';
import {
  Pagination,
  PaginationFromJSON,
  PaginationFromJSONTyped,
  PaginationToJSON,
} from '../common/Pagination.ts';

/**
 * The canonical collection envelope. The array is ALWAYS under `data`, never under the noun — so one accessor works for every list endpoint.
 */
export interface ListBrandingBrandSellersResponse {
  /**
   * The rows.
   */
  data: Array<ListBrandingBrandSellersItem>;
  pagination?: Pagination;
  /**
   * Endpoint-specific extras that are NOT pagination — e.g. `pendingCents`, `basis`. Omitted when empty.
   */
  meta?: { [key: string]: object; };
}

export function ListBrandingBrandSellersResponseFromJSON(json: any): ListBrandingBrandSellersResponse {
  return ListBrandingBrandSellersResponseFromJSONTyped(json, false);
}

export function ListBrandingBrandSellersResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListBrandingBrandSellersResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'data': ((json['data'] as Array<any>).map(ListBrandingBrandSellersItemFromJSON)),
    'pagination': !exists(json, 'pagination') ? undefined : PaginationFromJSON(json['pagination']),
    'meta': !exists(json, 'meta') ? undefined : json['meta'],
  };
}

export function ListBrandingBrandSellersResponseToJSON(value?: ListBrandingBrandSellersResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'data': ((value.data as Array<any>).map(ListBrandingBrandSellersItemToJSON)),
    'pagination': PaginationToJSON(value.pagination),
    'meta': value.meta,
  };
}

