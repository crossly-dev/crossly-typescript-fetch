import { exists, mapValues } from '../../runtime.ts';
import {
  ListBuyerMonitorMatchesItem,
  ListBuyerMonitorMatchesItemFromJSON,
  ListBuyerMonitorMatchesItemFromJSONTyped,
  ListBuyerMonitorMatchesItemToJSON,
} from './ListBuyerMonitorMatchesItem.ts';
import {
  Pagination,
  PaginationFromJSON,
  PaginationFromJSONTyped,
  PaginationToJSON,
} from '../common/Pagination.ts';

/**
 * The canonical collection envelope. The array is ALWAYS under `data`, never under the noun — so one accessor works for every list endpoint.
 */
export interface ListBuyerMonitorMatchesResponse {
  /**
   * The rows.
   */
  data: Array<ListBuyerMonitorMatchesItem>;
  pagination?: Pagination;
  /**
   * Endpoint-specific extras that are NOT pagination — e.g. `pendingCents`, `basis`. Omitted when empty.
   */
  meta?: { [key: string]: object; };
}

export function ListBuyerMonitorMatchesResponseFromJSON(json: any): ListBuyerMonitorMatchesResponse {
  return ListBuyerMonitorMatchesResponseFromJSONTyped(json, false);
}

export function ListBuyerMonitorMatchesResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListBuyerMonitorMatchesResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'data': ((json['data'] as Array<any>).map(ListBuyerMonitorMatchesItemFromJSON)),
    'pagination': !exists(json, 'pagination') ? undefined : PaginationFromJSON(json['pagination']),
    'meta': !exists(json, 'meta') ? undefined : json['meta'],
  };
}

export function ListBuyerMonitorMatchesResponseToJSON(value?: ListBuyerMonitorMatchesResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'data': ((value.data as Array<any>).map(ListBuyerMonitorMatchesItemToJSON)),
    'pagination': PaginationToJSON(value.pagination),
    'meta': value.meta,
  };
}

