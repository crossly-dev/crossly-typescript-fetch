import { exists, mapValues } from '../../runtime.ts';
import {
  ListTcgCreatorGamePacksItem,
  ListTcgCreatorGamePacksItemFromJSON,
  ListTcgCreatorGamePacksItemFromJSONTyped,
  ListTcgCreatorGamePacksItemToJSON,
} from './ListTcgCreatorGamePacksItem.ts';
import {
  Pagination,
  PaginationFromJSON,
  PaginationFromJSONTyped,
  PaginationToJSON,
} from '../common/Pagination.ts';

/**
 * The canonical collection envelope. The array is ALWAYS under `data`, never under the noun — so one accessor works for every list endpoint.
 */
export interface ListTcgCreatorGamePacksResponse {
  /**
   * The rows.
   */
  data: Array<ListTcgCreatorGamePacksItem>;
  pagination?: Pagination;
  /**
   * Endpoint-specific extras that are NOT pagination — e.g. `pendingCents`, `basis`. Omitted when empty.
   */
  meta?: { [key: string]: object; };
}

export function ListTcgCreatorGamePacksResponseFromJSON(json: any): ListTcgCreatorGamePacksResponse {
  return ListTcgCreatorGamePacksResponseFromJSONTyped(json, false);
}

export function ListTcgCreatorGamePacksResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListTcgCreatorGamePacksResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'data': ((json['data'] as Array<any>).map(ListTcgCreatorGamePacksItemFromJSON)),
    'pagination': !exists(json, 'pagination') ? undefined : PaginationFromJSON(json['pagination']),
    'meta': !exists(json, 'meta') ? undefined : json['meta'],
  };
}

export function ListTcgCreatorGamePacksResponseToJSON(value?: ListTcgCreatorGamePacksResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'data': ((value.data as Array<any>).map(ListTcgCreatorGamePacksItemToJSON)),
    'pagination': PaginationToJSON(value.pagination),
    'meta': value.meta,
  };
}

