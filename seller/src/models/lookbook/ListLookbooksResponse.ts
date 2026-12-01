import { exists, mapValues } from '../../runtime.ts';
import {
  ListLookbooksItem,
  ListLookbooksItemFromJSON,
  ListLookbooksItemFromJSONTyped,
  ListLookbooksItemToJSON,
} from './ListLookbooksItem.ts';
import {
  Pagination,
  PaginationFromJSON,
  PaginationFromJSONTyped,
  PaginationToJSON,
} from '../common/Pagination.ts';

/**
 * The canonical collection envelope. The array is ALWAYS under `data`, never under the noun — so one accessor works for every list endpoint.
 */
export interface ListLookbooksResponse {
  /**
   * The rows.
   */
  data: Array<ListLookbooksItem>;
  pagination?: Pagination;
  /**
   * Endpoint-specific extras that are NOT pagination — e.g. `pendingCents`, `basis`. Omitted when empty.
   */
  meta?: { [key: string]: object; };
}

export function ListLookbooksResponseFromJSON(json: any): ListLookbooksResponse {
  return ListLookbooksResponseFromJSONTyped(json, false);
}

export function ListLookbooksResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListLookbooksResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'data': ((json['data'] as Array<any>).map(ListLookbooksItemFromJSON)),
    'pagination': !exists(json, 'pagination') ? undefined : PaginationFromJSON(json['pagination']),
    'meta': !exists(json, 'meta') ? undefined : json['meta'],
  };
}

export function ListLookbooksResponseToJSON(value?: ListLookbooksResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'data': ((value.data as Array<any>).map(ListLookbooksItemToJSON)),
    'pagination': PaginationToJSON(value.pagination),
    'meta': value.meta,
  };
}

