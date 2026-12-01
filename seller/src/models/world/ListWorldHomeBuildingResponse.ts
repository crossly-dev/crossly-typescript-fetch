import { exists, mapValues } from '../../runtime.ts';
import {
  ListWorldHomeBuildingItem,
  ListWorldHomeBuildingItemFromJSON,
  ListWorldHomeBuildingItemFromJSONTyped,
  ListWorldHomeBuildingItemToJSON,
} from './ListWorldHomeBuildingItem.ts';
import {
  Pagination,
  PaginationFromJSON,
  PaginationFromJSONTyped,
  PaginationToJSON,
} from '../common/Pagination.ts';

/**
 * The canonical collection envelope. The array is ALWAYS under `data`, never under the noun — so one accessor works for every list endpoint.
 */
export interface ListWorldHomeBuildingResponse {
  /**
   * The rows.
   */
  data: Array<ListWorldHomeBuildingItem>;
  pagination?: Pagination;
  /**
   * Endpoint-specific extras that are NOT pagination — e.g. `pendingCents`, `basis`. Omitted when empty.
   */
  meta?: { [key: string]: object; };
}

export function ListWorldHomeBuildingResponseFromJSON(json: any): ListWorldHomeBuildingResponse {
  return ListWorldHomeBuildingResponseFromJSONTyped(json, false);
}

export function ListWorldHomeBuildingResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListWorldHomeBuildingResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'data': ((json['data'] as Array<any>).map(ListWorldHomeBuildingItemFromJSON)),
    'pagination': !exists(json, 'pagination') ? undefined : PaginationFromJSON(json['pagination']),
    'meta': !exists(json, 'meta') ? undefined : json['meta'],
  };
}

export function ListWorldHomeBuildingResponseToJSON(value?: ListWorldHomeBuildingResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'data': ((value.data as Array<any>).map(ListWorldHomeBuildingItemToJSON)),
    'pagination': PaginationToJSON(value.pagination),
    'meta': value.meta,
  };
}

