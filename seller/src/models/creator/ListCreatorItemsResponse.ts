import { exists, mapValues } from '../../runtime.ts';
import {
  ListCreatorItemsItem,
  ListCreatorItemsItemFromJSON,
  ListCreatorItemsItemFromJSONTyped,
  ListCreatorItemsItemToJSON,
} from './ListCreatorItemsItem.ts';
import {
  Pagination,
  PaginationFromJSON,
  PaginationFromJSONTyped,
  PaginationToJSON,
} from '../common/Pagination.ts';

/**
 * The canonical collection envelope. The array is ALWAYS under `data`, never under the noun — so one accessor works for every list endpoint.
 */
export interface ListCreatorItemsResponse {
  /**
   * The rows.
   */
  data: Array<ListCreatorItemsItem>;
  pagination?: Pagination;
  /**
   * Endpoint-specific extras that are NOT pagination — e.g. `pendingCents`, `basis`. Omitted when empty.
   */
  meta?: { [key: string]: object; };
}

export function ListCreatorItemsResponseFromJSON(json: any): ListCreatorItemsResponse {
  return ListCreatorItemsResponseFromJSONTyped(json, false);
}

export function ListCreatorItemsResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListCreatorItemsResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'data': ((json['data'] as Array<any>).map(ListCreatorItemsItemFromJSON)),
    'pagination': !exists(json, 'pagination') ? undefined : PaginationFromJSON(json['pagination']),
    'meta': !exists(json, 'meta') ? undefined : json['meta'],
  };
}

export function ListCreatorItemsResponseToJSON(value?: ListCreatorItemsResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'data': ((value.data as Array<any>).map(ListCreatorItemsItemToJSON)),
    'pagination': PaginationToJSON(value.pagination),
    'meta': value.meta,
  };
}

