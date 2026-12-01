import { exists, mapValues } from '../../runtime.ts';
import {
  ListBuyerLiveShipmentsItem,
  ListBuyerLiveShipmentsItemFromJSON,
  ListBuyerLiveShipmentsItemFromJSONTyped,
  ListBuyerLiveShipmentsItemToJSON,
} from './ListBuyerLiveShipmentsItem.ts';
import {
  Pagination,
  PaginationFromJSON,
  PaginationFromJSONTyped,
  PaginationToJSON,
} from '../common/Pagination.ts';

/**
 * The canonical collection envelope. The array is ALWAYS under `data`, never under the noun — so one accessor works for every list endpoint.
 */
export interface ListBuyerLiveShipmentsResponse {
  /**
   * The rows.
   */
  data: Array<ListBuyerLiveShipmentsItem>;
  pagination?: Pagination;
  /**
   * Endpoint-specific extras that are NOT pagination — e.g. `pendingCents`, `basis`. Omitted when empty.
   */
  meta?: { [key: string]: object; };
}

export function ListBuyerLiveShipmentsResponseFromJSON(json: any): ListBuyerLiveShipmentsResponse {
  return ListBuyerLiveShipmentsResponseFromJSONTyped(json, false);
}

export function ListBuyerLiveShipmentsResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListBuyerLiveShipmentsResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'data': ((json['data'] as Array<any>).map(ListBuyerLiveShipmentsItemFromJSON)),
    'pagination': !exists(json, 'pagination') ? undefined : PaginationFromJSON(json['pagination']),
    'meta': !exists(json, 'meta') ? undefined : json['meta'],
  };
}

export function ListBuyerLiveShipmentsResponseToJSON(value?: ListBuyerLiveShipmentsResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'data': ((value.data as Array<any>).map(ListBuyerLiveShipmentsItemToJSON)),
    'pagination': PaginationToJSON(value.pagination),
    'meta': value.meta,
  };
}

