import { exists, mapValues } from '../../runtime.ts';
import {
  ListToolboxLibraryItem,
  ListToolboxLibraryItemFromJSON,
  ListToolboxLibraryItemFromJSONTyped,
  ListToolboxLibraryItemToJSON,
} from './ListToolboxLibraryItem.ts';
import {
  Pagination,
  PaginationFromJSON,
  PaginationFromJSONTyped,
  PaginationToJSON,
} from '../common/Pagination.ts';

/**
 * The canonical collection envelope. The array is ALWAYS under `data`, never under the noun — so one accessor works for every list endpoint.
 */
export interface ListToolboxLibraryResponse {
  /**
   * The rows.
   */
  data: Array<ListToolboxLibraryItem>;
  pagination?: Pagination;
  /**
   * Endpoint-specific extras that are NOT pagination — e.g. `pendingCents`, `basis`. Omitted when empty.
   */
  meta?: { [key: string]: object; };
}

export function ListToolboxLibraryResponseFromJSON(json: any): ListToolboxLibraryResponse {
  return ListToolboxLibraryResponseFromJSONTyped(json, false);
}

export function ListToolboxLibraryResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListToolboxLibraryResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'data': ((json['data'] as Array<any>).map(ListToolboxLibraryItemFromJSON)),
    'pagination': !exists(json, 'pagination') ? undefined : PaginationFromJSON(json['pagination']),
    'meta': !exists(json, 'meta') ? undefined : json['meta'],
  };
}

export function ListToolboxLibraryResponseToJSON(value?: ListToolboxLibraryResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'data': ((value.data as Array<any>).map(ListToolboxLibraryItemToJSON)),
    'pagination': PaginationToJSON(value.pagination),
    'meta': value.meta,
  };
}

