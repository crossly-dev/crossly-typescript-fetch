import { exists, mapValues } from '../../runtime.ts';
import {
  ListCbxSubjectGrantsItem,
  ListCbxSubjectGrantsItemFromJSON,
  ListCbxSubjectGrantsItemFromJSONTyped,
  ListCbxSubjectGrantsItemToJSON,
} from './ListCbxSubjectGrantsItem.ts';
import {
  Pagination,
  PaginationFromJSON,
  PaginationFromJSONTyped,
  PaginationToJSON,
} from '../common/Pagination.ts';

/**
 * The canonical collection envelope. The array is ALWAYS under `data`, never under the noun — so one accessor works for every list endpoint.
 */
export interface ListCbxSubjectGrantsResponse {
  /**
   * The rows.
   */
  data: Array<ListCbxSubjectGrantsItem>;
  pagination?: Pagination;
  /**
   * Endpoint-specific extras that are NOT pagination — e.g. `pendingCents`, `basis`. Omitted when empty.
   */
  meta?: { [key: string]: object; };
}

export function ListCbxSubjectGrantsResponseFromJSON(json: any): ListCbxSubjectGrantsResponse {
  return ListCbxSubjectGrantsResponseFromJSONTyped(json, false);
}

export function ListCbxSubjectGrantsResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListCbxSubjectGrantsResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'data': ((json['data'] as Array<any>).map(ListCbxSubjectGrantsItemFromJSON)),
    'pagination': !exists(json, 'pagination') ? undefined : PaginationFromJSON(json['pagination']),
    'meta': !exists(json, 'meta') ? undefined : json['meta'],
  };
}

export function ListCbxSubjectGrantsResponseToJSON(value?: ListCbxSubjectGrantsResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'data': ((value.data as Array<any>).map(ListCbxSubjectGrantsItemToJSON)),
    'pagination': PaginationToJSON(value.pagination),
    'meta': value.meta,
  };
}

