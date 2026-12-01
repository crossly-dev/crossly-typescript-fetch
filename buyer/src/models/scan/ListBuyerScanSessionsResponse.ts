import { exists, mapValues } from '../../runtime.ts';
import {
  ListBuyerScanSessionsItem,
  ListBuyerScanSessionsItemFromJSON,
  ListBuyerScanSessionsItemFromJSONTyped,
  ListBuyerScanSessionsItemToJSON,
} from './ListBuyerScanSessionsItem.ts';
import {
  Pagination,
  PaginationFromJSON,
  PaginationFromJSONTyped,
  PaginationToJSON,
} from '../common/Pagination.ts';

/**
 * The canonical collection envelope. The array is ALWAYS under `data`, never under the noun — so one accessor works for every list endpoint.
 */
export interface ListBuyerScanSessionsResponse {
  /**
   * The rows.
   */
  data: Array<ListBuyerScanSessionsItem>;
  pagination?: Pagination;
  /**
   * Endpoint-specific extras that are NOT pagination — e.g. `pendingCents`, `basis`. Omitted when empty.
   */
  meta?: { [key: string]: object; };
}

export function ListBuyerScanSessionsResponseFromJSON(json: any): ListBuyerScanSessionsResponse {
  return ListBuyerScanSessionsResponseFromJSONTyped(json, false);
}

export function ListBuyerScanSessionsResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListBuyerScanSessionsResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'data': ((json['data'] as Array<any>).map(ListBuyerScanSessionsItemFromJSON)),
    'pagination': !exists(json, 'pagination') ? undefined : PaginationFromJSON(json['pagination']),
    'meta': !exists(json, 'meta') ? undefined : json['meta'],
  };
}

export function ListBuyerScanSessionsResponseToJSON(value?: ListBuyerScanSessionsResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'data': ((value.data as Array<any>).map(ListBuyerScanSessionsItemToJSON)),
    'pagination': PaginationToJSON(value.pagination),
    'meta': value.meta,
  };
}

