import { exists, mapValues } from '../../runtime.ts';
import {
  ListBuyerHomeBuildersItem,
  ListBuyerHomeBuildersItemFromJSON,
  ListBuyerHomeBuildersItemFromJSONTyped,
  ListBuyerHomeBuildersItemToJSON,
} from './ListBuyerHomeBuildersItem.ts';
import {
  Pagination,
  PaginationFromJSON,
  PaginationFromJSONTyped,
  PaginationToJSON,
} from '../common/Pagination.ts';

/**
 * The canonical collection envelope. The array is ALWAYS under `data`, never under the noun — so one accessor works for every list endpoint.
 */
export interface ListBuyerHomeBuildersResponse {
  /**
   * The rows.
   */
  data: Array<ListBuyerHomeBuildersItem>;
  pagination?: Pagination;
  /**
   * Endpoint-specific extras that are NOT pagination — e.g. `pendingCents`, `basis`. Omitted when empty.
   */
  meta?: { [key: string]: object; };
}

export function ListBuyerHomeBuildersResponseFromJSON(json: any): ListBuyerHomeBuildersResponse {
  return ListBuyerHomeBuildersResponseFromJSONTyped(json, false);
}

export function ListBuyerHomeBuildersResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListBuyerHomeBuildersResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'data': ((json['data'] as Array<any>).map(ListBuyerHomeBuildersItemFromJSON)),
    'pagination': !exists(json, 'pagination') ? undefined : PaginationFromJSON(json['pagination']),
    'meta': !exists(json, 'meta') ? undefined : json['meta'],
  };
}

export function ListBuyerHomeBuildersResponseToJSON(value?: ListBuyerHomeBuildersResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'data': ((value.data as Array<any>).map(ListBuyerHomeBuildersItemToJSON)),
    'pagination': PaginationToJSON(value.pagination),
    'meta': value.meta,
  };
}

