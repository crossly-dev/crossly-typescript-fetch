import { exists, mapValues } from '../../runtime.ts';
import {
  ListMarketVariantTiersItem,
  ListMarketVariantTiersItemFromJSON,
  ListMarketVariantTiersItemFromJSONTyped,
  ListMarketVariantTiersItemToJSON,
} from './ListMarketVariantTiersItem.ts';
import {
  Pagination,
  PaginationFromJSON,
  PaginationFromJSONTyped,
  PaginationToJSON,
} from '../common/Pagination.ts';

/**
 * The canonical collection envelope. The array is ALWAYS under `data`, never under the noun — so one accessor works for every list endpoint.
 */
export interface ListMarketVariantTiersResponse {
  /**
   * The rows.
   */
  data: Array<ListMarketVariantTiersItem>;
  pagination?: Pagination;
  /**
   * Endpoint-specific extras that are NOT pagination — e.g. `pendingCents`, `basis`. Omitted when empty.
   */
  meta?: { [key: string]: object; };
}

export function ListMarketVariantTiersResponseFromJSON(json: any): ListMarketVariantTiersResponse {
  return ListMarketVariantTiersResponseFromJSONTyped(json, false);
}

export function ListMarketVariantTiersResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListMarketVariantTiersResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'data': ((json['data'] as Array<any>).map(ListMarketVariantTiersItemFromJSON)),
    'pagination': !exists(json, 'pagination') ? undefined : PaginationFromJSON(json['pagination']),
    'meta': !exists(json, 'meta') ? undefined : json['meta'],
  };
}

export function ListMarketVariantTiersResponseToJSON(value?: ListMarketVariantTiersResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'data': ((value.data as Array<any>).map(ListMarketVariantTiersItemToJSON)),
    'pagination': PaginationToJSON(value.pagination),
    'meta': value.meta,
  };
}

