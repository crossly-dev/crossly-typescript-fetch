import { exists, mapValues } from '../../runtime.ts';
import {
  ListBuyerHomeBuildingItem,
  ListBuyerHomeBuildingItemFromJSON,
  ListBuyerHomeBuildingItemFromJSONTyped,
  ListBuyerHomeBuildingItemToJSON,
} from './ListBuyerHomeBuildingItem.ts';
import {
  Pagination,
  PaginationFromJSON,
  PaginationFromJSONTyped,
  PaginationToJSON,
} from '../common/Pagination.ts';

/**
 * The canonical collection envelope. The array is ALWAYS under `data`, never under the noun — so one accessor works for every list endpoint.
 */
export interface ListBuyerHomeBuildingResponse {
  /**
   * The rows.
   */
  data: Array<ListBuyerHomeBuildingItem>;
  pagination?: Pagination;
  /**
   * Endpoint-specific extras that are NOT pagination — e.g. `pendingCents`, `basis`. Omitted when empty.
   */
  meta?: { [key: string]: object; };
}

export function ListBuyerHomeBuildingResponseFromJSON(json: any): ListBuyerHomeBuildingResponse {
  return ListBuyerHomeBuildingResponseFromJSONTyped(json, false);
}

export function ListBuyerHomeBuildingResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListBuyerHomeBuildingResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'data': ((json['data'] as Array<any>).map(ListBuyerHomeBuildingItemFromJSON)),
    'pagination': !exists(json, 'pagination') ? undefined : PaginationFromJSON(json['pagination']),
    'meta': !exists(json, 'meta') ? undefined : json['meta'],
  };
}

export function ListBuyerHomeBuildingResponseToJSON(value?: ListBuyerHomeBuildingResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'data': ((value.data as Array<any>).map(ListBuyerHomeBuildingItemToJSON)),
    'pagination': PaginationToJSON(value.pagination),
    'meta': value.meta,
  };
}

