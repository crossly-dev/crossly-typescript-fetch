import { exists, mapValues } from '../../runtime.ts';
import {
  ListBuyerActivityItem,
  ListBuyerActivityItemFromJSON,
  ListBuyerActivityItemFromJSONTyped,
  ListBuyerActivityItemToJSON,
} from './ListBuyerActivityItem.ts';
import {
  Pagination,
  PaginationFromJSON,
  PaginationFromJSONTyped,
  PaginationToJSON,
} from '../common/Pagination.ts';

/**
 * The canonical collection envelope. The array is ALWAYS under `data`, never under the noun — so one accessor works for every list endpoint.
 */
export interface ListBuyerActivityResponse {
  /**
   * The rows.
   */
  data: Array<ListBuyerActivityItem>;
  pagination?: Pagination;
  /**
   * Endpoint-specific extras that are NOT pagination — e.g. `pendingCents`, `basis`. Omitted when empty.
   */
  meta?: { [key: string]: object; };
}

export function ListBuyerActivityResponseFromJSON(json: any): ListBuyerActivityResponse {
  return ListBuyerActivityResponseFromJSONTyped(json, false);
}

export function ListBuyerActivityResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListBuyerActivityResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'data': ((json['data'] as Array<any>).map(ListBuyerActivityItemFromJSON)),
    'pagination': !exists(json, 'pagination') ? undefined : PaginationFromJSON(json['pagination']),
    'meta': !exists(json, 'meta') ? undefined : json['meta'],
  };
}

export function ListBuyerActivityResponseToJSON(value?: ListBuyerActivityResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'data': ((value.data as Array<any>).map(ListBuyerActivityItemToJSON)),
    'pagination': PaginationToJSON(value.pagination),
    'meta': value.meta,
  };
}

